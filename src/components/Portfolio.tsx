import { ArrowUpRight, Briefcase } from "lucide-react";
import Image from "next/image";
import { projects } from "@/data/projects";
import { accentClasses } from "@/lib/accents";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import Reveal from "./Reveal";

export default function Portfolio() {
  return (
    <Section
      id="portfolio"
      className="bg-sky-wash"
    >
      <SectionHeading
        title="Selected Work"
        tagline="A look at what we build, from online stores to AI assistants."
        icon={Briefcase}
      />

      {/* Add or edit projects in data/projects.ts — this grid maps over the array. */}
      <div className="motion-stagger mt-12 grid gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-8">
        {projects.map((project) => (
          <Reveal
            as="article"
            key={project.id}
            className="motion-lift flex min-w-0 flex-col overflow-hidden rounded-card-lg border border-carbon bg-paper-white"
          >
            <div
              className={`relative grid h-52 place-items-center border-b border-carbon sm:h-56 ${accentClasses[project.accent]}`}
            >
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.title} ${project.category.toLowerCase()} website preview`}
                  fill
                   sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 40px), 33vw"
                   className="object-cover"
                />
              ) : (
                <span aria-hidden="true" className="display-type font-lateral text-[8rem] text-carbon">
                  {project.mark}
                </span>
              )}
              <span className="rounded-pill absolute left-3 top-3 max-w-[calc(100%-24px)] truncate border border-carbon bg-paper-white px-3 py-1.5 text-[11px] font-bold leading-none tracking-[0.03em] text-carbon sm:left-4 sm:top-4 sm:text-xs">
                {project.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="break-words text-[22px] font-bold leading-[1.2] sm:text-[24px]">{project.title}</h3>
              <p className="mt-3 text-[15px] font-medium leading-[1.45]">{project.description}</p>

              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-pill border border-carbon bg-soft-mist px-3 py-1.5 text-xs font-bold leading-none tracking-[0.03em]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <Button
                  href={project.href}
                  icon={<ArrowUpRight className="size-4" strokeWidth={2.5} />}
                >
                  View project
                </Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
