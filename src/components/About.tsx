import { Layers, Bot, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type DotPosition =
  | "bottom-left"
  | "bottom-right"
  | "center"
  | "center-right"
  | "top-left"
  | "top-right";

type Pillar = {
  title: string;
  description: string;
  icon: LucideIcon;
  glow: string;
  dotPositions: DotPosition[];
  layout: string;
};

const dotMasks: Record<DotPosition, string> = {
  "bottom-left": "radial-gradient(ellipse 68% 58% at 0% 100%, black 0%, transparent 76%)",
  "bottom-right": "radial-gradient(ellipse 68% 58% at 100% 100%, black 0%, transparent 76%)",
  center: "radial-gradient(ellipse 44% 42% at 50% 52%, black 0%, transparent 82%)",
  "center-right": "radial-gradient(ellipse 52% 62% at 100% 52%, black 0%, transparent 78%)",
  "top-left": "radial-gradient(ellipse 65% 58% at 0% 0%, black 0%, transparent 76%)",
  "top-right": "radial-gradient(ellipse 68% 58% at 100% 0%, black 0%, transparent 76%)",
};

const pillars: Pillar[] = [
  {
    title: "Modern Tech Stack",
    description:
      "React and Next.js under the hood, so your site loads fast, ranks well, and is easy to grow as your business does.",
    icon: Layers,
    glow: "rgba(77, 162, 255, 0.2)",
    dotPositions: ["bottom-right", "top-left"],
    layout: "md:-rotate-1",
  },
  {
    title: "AI-Powered Solutions",
    description:
      "Chatbots and automations that answer customers, capture leads, and take repetitive work off your plate around the clock.",
    icon: Bot,
    glow: "rgba(140, 115, 255, 0.2)",
    dotPositions: ["top-left", "center-right"],
    layout: "md:translate-y-10 md:rotate-1",
  },
  {
    title: "Result-Driven Approach",
    description:
      "Every project starts with a goal — more enquiries, faster replies, higher sales — and we measure our work against it.",
    icon: Target,
    glow: "rgba(85, 219, 156, 0.16)",
    dotPositions: ["top-right", "bottom-left"],
    layout: "md:-rotate-1",
  },
];

function CardGlow({
  color,
  dotPositions,
}: {
  color: Pillar["glow"];
  dotPositions: Pillar["dotPositions"];
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div
        className="absolute -bottom-[48%] -right-[28%] h-[115%] w-[100%] rounded-full blur-[48px]"
        style={{
          background: `radial-gradient(ellipse at center, ${color} 0%, transparent 68%)`,
        }}
      />
      <div
        className="absolute -left-[38%] -top-[52%] h-[105%] w-[100%] rounded-full opacity-60 blur-[52px]"
        style={{
          background: `radial-gradient(ellipse at center, ${color} 0%, transparent 68%)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.035] via-transparent to-transparent" />
      {dotPositions.map((position) => (
        <div
          key={position}
          className="absolute inset-0 opacity-80"
          style={{
            backgroundImage: "radial-gradient(circle, rgb(255 255 255 / 0.42) 1.3px, transparent 1.8px)",
            backgroundSize: "14px 14px",
            maskImage: dotMasks[position],
          }}
        />
      ))}
    </div>
  );
}

export default function About() {
  return (
    <Section
      id="about"
      className="bg-paper-white"
    >
      <SectionHeading
        title="Why Algovita Digital"
        tagline="Modern code, smart automation, and a focus on results you can measure."
        icon={Layers}
      />

      <div className="motion-stagger mt-20 grid gap-6 md:mt-28 md:grid-cols-3 md:gap-8">
        {pillars.map(({ title, description, icon: Icon, glow, dotPositions, layout }) => (
          <Reveal
            as="article"
            key={title}
            className={`motion-lift relative isolate overflow-hidden rounded-card-lg border border-white/20 bg-carbon p-6 text-paper-white md:p-8 ${layout}`}
          >
            <CardGlow color={glow} dotPositions={dotPositions} />
            <div className="relative z-10">
              <div className="grid size-14 place-items-center rounded-icon border border-carbon bg-paper-white text-carbon">
                <Icon className="size-7" strokeWidth={2.25} />
              </div>
              <h3 className="mt-8 text-[30px] font-bold leading-[1.1]">{title}</h3>
              <p className="mt-4 text-[15px] font-medium leading-[1.39] text-white/75">{description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
