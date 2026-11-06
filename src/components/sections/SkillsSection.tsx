"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/FadeIn";
import { TechLogo } from "@/components/systems/TechLogo";
import { Squiggle, Star } from "@/components/zine/Doodles";
import { LogoLoop } from "@/components/zine/LogoLoop";
import { TornEdge } from "@/components/zine/TornEdge";
import { getSkillBrief, getSkillDeployments } from "@/data/skill-briefs";
import { skillCategories } from "@/data/skills";
import { allSystems } from "@/data/systems";

const FADE = { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };
const CHIP_ROTATIONS = [-1.5, 1, -0.5, 1.5, -1, 0.5];

function DeploymentStrip({
  skill,
  onClear,
  compact = false,
}: {
  skill: string;
  onClear: () => void;
  compact?: boolean;
}) {
  const brief = getSkillBrief(skill);
  const deployments = getSkillDeployments(skill);

  return (
    <motion.div
      key={skill}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={FADE}
      className={
        compact
          ? "mt-4 border-t-[3px] border-ink pt-4"
          : "mt-12 border-[3px] border-ink bg-offwhite p-6 print-shadow md:p-8"
      }
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <p className="max-w-3xl text-sm leading-relaxed md:text-base">
          <span className="zine-display text-2xl">{skill}</span>
          {brief && <span className="ml-2 font-medium"> — {brief.context}</span>}
        </p>
        <button
          type="button"
          onClick={onClear}
          className="shrink-0 rounded-full border border-white/25 px-3 py-1 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors hover:border-[#cfff00] hover:bg-[#cfff00] hover:text-black"
        >
          Clear ✕
        </button>
      </div>

      {deployments.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {deployments.map((project) => (
            <Link
              key={project.id}
              href={project.href}
              className="rounded-full border border-black/20 bg-[#cfff00] px-3 py-1.5 font-mono text-[11px] tracking-wide text-black transition-transform hover:-rotate-2 hover:bg-white"
            >
              {project.id} · {project.title} ↗
            </Link>
          ))}
        </div>
      ) : (
        <p className="font-mono text-xs tracking-[0.14em] uppercase">Still cooking</p>
      )}
    </motion.div>
  );
}

function SkillChip({
  skill,
  index,
  isSelected,
  onSelect,
}: {
  skill: string;
  index: number;
  isSelected: boolean;
  onSelect: (skill: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(skill)}
      aria-pressed={isSelected}
      style={{ rotate: `${CHIP_ROTATIONS[index % CHIP_ROTATIONS.length]}deg` }}
      className={`wiggle-hover cursor-pointer border-2 border-ink px-3.5 py-2 font-mono text-xs tracking-wide transition-colors duration-150 md:text-sm ${
        isSelected
          ? "bg-[#cfff00] text-black"
          : "bg-white/5 text-ink hover:bg-[#cfff00] hover:text-black"
      }`}
    >
      {skill}
    </button>
  );
}

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const stackLogos = useMemo(() => {
    const unique = new Set<string>();
    allSystems.forEach((system) => {
      Object.values(system.technologies).forEach((group) => group.forEach((t) => unique.add(t)));
    });
    return Array.from(unique);
  }, []);

  const handleSelect = (skill: string) => {
    setSelectedSkill((current) => (current === skill ? null : skill));
  };

  return (
    <section id="skills" className="relative scroll-mt-0 bg-transparent text-ink">
      <TornEdge position="top" className="text-[#060706]" seed={17} />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,rgba(6,7,6,0.5)_0%,rgba(6,7,6,0.18)_30%,rgba(6,7,6,0.28)_100%)]"
        aria-hidden
      />

      <div className="section-block relative z-[1]">
        <FadeIn>
          <p className="tape-label mb-6 rotate-1 text-[#cfff00]">05 — What&apos;s in the bag</p>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div className="relative inline-block">
            <h2 className="zine-mega text-[clamp(5rem,16vw,15rem)]">
              Tool<span className="text-[#cfff00]">box</span>
            </h2>
            <Star className="absolute -top-4 -right-12 h-16 w-16 rotate-12 text-[#cfff00] md:-right-20 md:h-24 md:w-24" delay={0.5} />
          </div>
          <Squiggle className="mt-4 block h-4 w-48 text-[#cfff00] md:w-72" delay={0.4} />
        </FadeIn>
      </div>

      <div className="relative z-[1] border-y border-white/15 bg-black/45 py-5 text-white backdrop-blur-[2px]">
        <LogoLoop
          duration={45}
          items={stackLogos.map((name) => (
            <div
              key={name}
              className="flex items-center gap-3 rounded-full border border-white/20 px-5 py-2"
            >
              <TechLogo name={name} className="h-6 w-6 text-white" />
              <span className="font-mono text-sm tracking-wide whitespace-nowrap">{name}</span>
            </div>
          ))}
        />
      </div>

      <div className="section-block relative z-[1] pt-14 md:pt-20">
        <p className="mb-8 font-marker-note text-xl md:text-2xl">
          poke a tool to see where I&apos;ve used it ↓
        </p>

        <StaggerContainer className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <StaggerItem key={category.title}>
              <div
                className={`transition-opacity duration-200 ${
                  selectedSkill && !category.items.includes(selectedSkill)
                    ? "opacity-40"
                    : "opacity-100"
                }`}
              >
                <h3 className="zine-display mb-3 flex items-center gap-2 text-2xl md:text-3xl">
                  <span className="text-[#cfff00]">✳</span>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill, i) => (
                    <SkillChip
                      key={skill}
                      skill={skill}
                      index={i}
                      isSelected={selectedSkill === skill}
                      onSelect={handleSelect}
                    />
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {selectedSkill && category.items.includes(selectedSkill) && (
                    <div className="md:hidden">
                      <DeploymentStrip
                        skill={selectedSkill}
                        onClear={() => setSelectedSkill(null)}
                        compact
                      />
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatePresence mode="wait">
          {selectedSkill && (
            <div className="hidden md:block">
              <DeploymentStrip skill={selectedSkill} onClear={() => setSelectedSkill(null)} />
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
