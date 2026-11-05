import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { ScribbleCircle } from "@/components/zine/Doodles";
import { SystemIndexRow } from "@/components/systems/SystemIndexRow";
import { allSystems } from "@/data/systems";
import { getCanonicalUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Complete Archive",
  description:
    "Full index of documented systems — flagship platforms, experiments, and side quests from 001 to 011.",
  alternates: {
    canonical: getCanonicalUrl("/archive"),
  },
  openGraph: {
    title: "Complete Archive · Arnav Deka",
    description:
      "Full index of documented systems — flagship platforms, experiments, and side quests from 001 to 011.",
    url: getCanonicalUrl("/archive"),
  },
};

export default function ArchivePage() {
  return (
    <div>
      <header className="page-padding bg-void pt-28 pb-16 text-white md:pt-36 md:pb-24">
        <FadeIn>
          <Link
            href="/#archive"
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors hover:border-[#cfff00] hover:bg-[#cfff00] hover:text-black"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            Back home
          </Link>
        </FadeIn>

        <FadeIn delay={0.05}>
          <p className="tape-label mt-12 mb-6 rotate-1 text-[#cfff00]">Everything, in one place</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="zine-mega relative inline-block text-[clamp(4.5rem,16vw,15rem)]">
            All my
            <br />
            <span className="text-[#cfff00]">projects</span>
            <ScribbleCircle className="pointer-events-none absolute -inset-x-6 -inset-y-4 h-[calc(100%+2rem)] w-[calc(100%+3rem)] text-[#cfff00]/50" delay={0.5} />
          </h1>
        </FadeIn>

        <FadeIn className="mt-10 max-w-2xl" delay={0.2}>
          <p className="text-base leading-relaxed font-medium md:text-lg">
            Every project leaves something behind — an insight, a new skill, a problem
            solved or a lesson learned. Here are all of them: the big launches, the
            prototypes, the client work and the weekend experiments.
          </p>
        </FadeIn>

        <FadeIn className="mt-8" delay={0.25}>
          <p className="font-mono text-sm tracking-[0.14em] uppercase">
            [ {allSystems.length} projects and counting ]
          </p>
        </FadeIn>
      </header>

      <div className="bg-seashell pb-24 md:pb-32">
        {allSystems.map((system, index) => (
          <SystemIndexRow key={system.id} system={system} index={index} />
        ))}
      </div>
    </div>
  );
}
