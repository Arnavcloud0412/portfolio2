"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { TechLogo } from "@/components/systems/TechLogo";
import type { SystemDetail } from "@/data/systems";

const TECH_LABELS: Record<keyof SystemDetail["technologies"], string> = {
  frontend: "Frontend",
  backend: "Backend",
  data: "Data & ML",
  infra: "Infrastructure",
};

const CARD_BG = [
  "bg-acid text-black",
  "bg-pink text-black",
  "bg-offwhite text-ink",
  "bg-offwhite text-ink",
];

export function SystemTechStack({
  technologies,
}: {
  technologies: SystemDetail["technologies"];
}) {
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {(Object.keys(technologies) as (keyof SystemDetail["technologies"])[]).map((key, i) => (
        <FadeIn key={key} delay={0.1 + i * 0.05}>
          <div>
            <p className={`zine-display mb-4 inline-block px-2 py-1 text-2xl ${CARD_BG[i % CARD_BG.length]} border-2 border-ink`}>
              {TECH_LABELS[key]}
            </p>
            <ul className="space-y-2.5">
              {technologies[key].map((tech) => (
                <li key={tech}>
                  <div className="group flex items-center gap-3 border-2 border-ink bg-offwhite px-3 py-2.5 text-ink transition-all hover:-translate-y-0.5 hover:bg-[#cfff00] hover:text-black hover:shadow-[4px_4px_0_0_#0d0d0d]">
                    <TechLogo name={tech} className="h-6 w-6 shrink-0 text-current" />
                    <span className="font-mono text-xs tracking-wide text-current">{tech}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
