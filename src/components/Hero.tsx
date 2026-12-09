import {
  ArrowDown,
  ArrowRight,
  Code2,
  ShoppingBag,
  Sparkles,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Section from "./Section";
import Button from "./Button";

const strengths = [
  { label: "Custom full-stack builds", icon: Code2 },
  { label: "AI workflow automation", icon: Workflow },
  { label: "E-commerce storefronts", icon: ShoppingBag },
];

export default function Hero() {
  return (
    <Section
      id="top"
      className="bg-sky-wash hero-background"
      innerClassName="pt-24 pb-16 md:pt-28 md:pb-20"
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-8 xl:gap-12">
        <div className="relative z-10 order-1">
          <div className="mb-4 inline-flex items-center gap-2 rounded-pill border border-carbon px-3 py-2 text-[11px] font-bold tracking-[0.12em] text-carbon shadow-sm">
            <Sparkles aria-hidden="true" className="size-3.5" strokeWidth={2.25} />
            <span>BEYOND CODE. INTO AUTOMATION.</span>
          </div>

          <h1 className="motion-enter display-type font-lateral text-left text-balance text-[clamp(2rem,3.8vw,3.75rem)] leading-[1.05]">
            Transforming Businesses with{" "}
            <span className="text-sunburst [-webkit-text-stroke:1px_var(--color-carbon)] drop-shadow-[0_2px_0_rgba(17,24,39,0.16)]">
              Next-Gen Web Development
            </span>{" "}
            &amp; AI Automation
          </h1>

          <p className="motion-enter motion-delay-1 mt-5 max-w-xl text-[clamp(1.05rem,1.8vw,1.5rem)] font-medium leading-relaxed md:mt-6">
            We build high-performance web applications and intelligent AI automations
            that save time, scale sales, and elevate your brand.
          </p>
        </div>

        <div className="motion-enter motion-delay-2 relative z-10 order-2 flex flex-col items-center lg:col-span-2 lg:order-3 lg:mt-2">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              href="#contact"
              variant="primary"
              icon={<ArrowRight className="size-4" strokeWidth={2.5} />}
            >
              Let&apos;s Talk
            </Button>
            <Button
              href="#services"
              variant="secondary"
              icon={<ArrowDown className="size-4" strokeWidth={2.5} />}
            >
              Explore Services
            </Button>
          </div>

          <ul
            aria-label="Our core capabilities"
            className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
          >
            {strengths.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 sm:text-sm"
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sunburst text-carbon">
                  <Icon
                    aria-hidden="true"
                    className="size-3.5"
                    strokeWidth={2}
                  />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="motion-enter motion-delay-1 relative order-3 mx-auto w-full max-w-[640px] md:max-w-[520px] lg:order-2 lg:max-w-[640px] lg:justify-self-end lg:self-start">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(77,162,255,0.28),rgba(92,74,222,0.12)_52%,transparent_76%)] blur-2xl"
          />
          <div className="relative rounded-[2rem] border-2 border-carbon bg-paper-white p-0.5 shadow-[0_24px_70px_-24px_rgba(17,24,39,0.42)]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[1.80rem] bg-[#08142b]">
              <Image
                src="/software-developer-hero.jpg"
                alt="Software developer working at a computer in a blue-lit workspace"
                fill
                sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) 520px, (max-width: 1279px) 45vw, 640px"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08142b]/80 via-[#08142b]/5 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                <p className="max-w-[16rem] text-balance text-lg font-bold leading-tight text-white drop-shadow sm:text-2xl">
                  Thoughtful technology. Real-world impact.
                </p>
                <span className="shrink-0 rounded-pill border border-white/40 bg-white/15 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-white shadow-sm backdrop-blur-md sm:text-xs">
                  WEB + AI
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
