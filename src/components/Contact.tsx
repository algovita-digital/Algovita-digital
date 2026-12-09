import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import Section from "./Section";
import SectionIcon from "./SectionIcon";
import Button from "./Button";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <Section
      id="contact"
      className="bg-paper-white"
    >
      <Reveal className="flex items-start justify-between gap-4 md:gap-8">
        <h2 className="display-type font-lateral text-[clamp(2.25rem,5vw,9rem)]">
          Let&apos;s talk
        </h2>
        <SectionIcon icon={MessageCircle} />
      </Reveal>

      <div className="motion-stagger mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <Reveal>
          <p className="max-w-xl text-[clamp(1.05rem,1.8vw,1.5rem)] font-medium leading-[1.25]">
            {site.tagline} Tell us what you&apos;re building and we&apos;ll reply
            with a clear plan.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Social media">
            {site.socials.map((social) => (
              <li key={social.label}>
                <Button
                  href={social.href}
                  icon={<ArrowUpRight className="size-4" strokeWidth={2.5} />}
                >
                  {social.label}
                </Button>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="motion-lift rounded-card-lg border border-carbon bg-voltage-violet p-6 text-paper-white md:p-8">
          <h3 className="text-[30px] font-bold leading-[1.1]">Start a conversation</h3>
          <p className="mt-3 text-[15px] font-medium leading-[1.39]">
            The fastest way to reach us is WhatsApp. Email works just as well.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <Button
              href={site.whatsappUrl}
              variant="filled"
              icon={<MessageCircle className="size-4" strokeWidth={2.5} />}
            >
              Chat on WhatsApp
            </Button>
            <Button
              href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(site.email)}`}
              icon={<Mail className="size-4" strokeWidth={2.5} />}
            >
              {site.email}
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
