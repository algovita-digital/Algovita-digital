import type { LucideIcon } from "lucide-react";

type SectionIconProps = {
  icon: LucideIcon;
};

export default function SectionIcon({ icon: Icon }: SectionIconProps) {
  return (
    <span
      aria-hidden="true"
      className="mt-1 grid size-9 shrink-0 place-items-center rounded-icon border border-carbon/10 bg-paper-white text-voltage-violet shadow-sm md:size-12"
    >
      <Icon className="size-4 md:size-5" strokeWidth={1.75} />
    </span>
  );
}
