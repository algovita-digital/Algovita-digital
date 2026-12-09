import type { LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionIcon from "./SectionIcon";

type SectionHeadingProps = {
  title: string;
  tagline: string;
  icon?: LucideIcon;
};

/** Display headline + Aeonik tagline pair (DESIGN.md: display type is always paired with a tagline). */
export default function SectionHeading({ title, tagline, icon }: SectionHeadingProps) {
  return (
    <Reveal className="flex items-start justify-between gap-3 sm:gap-6 md:gap-8">
      <div className="min-w-0">
        <h2 className="display-type font-lateral max-w-[14ch] text-[clamp(2.25rem,8vw,6.75rem)] md:text-[clamp(3.5rem,5vw,6.75rem)]">
          {title}
        </h2>
        <p className="mt-5 max-w-xl text-[clamp(1rem,4vw,1.5rem)] font-medium leading-[1.35] sm:mt-8 md:text-[clamp(1.05rem,1.8vw,1.5rem)] md:leading-[1.25]">
          {tagline}
        </p>
      </div>
      {icon && <SectionIcon icon={icon} />}
    </Reveal>
  );
}
