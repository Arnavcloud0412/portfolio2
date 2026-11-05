"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Arrow, ScribbleCircle } from "@/components/zine/Doodles";
import { Sticker } from "@/components/zine/Sticker";
import { archiveSystems, getSystemPath } from "@/data/systems";

const STICKER_STYLES = [
  "bg-[#121212] text-white",
  "bg-void text-[#cfff00]",
  "bg-[#161616] text-white",
  "bg-[#0c0c0c] text-white",
  "bg-offwhite text-ink",
  "bg-[#121212] text-[#cfff00]",
];
const ROTATIONS = [-6, 4, -3, 7, -5, 3];

export function ArchiveSection() {
  return (
    <section id="archive" className="section-block relative scroll-mt-0 bg-seashell">
      <FadeIn>
        <p className="tape-label mb-6 -rotate-1">03 — More work</p>
      </FadeIn>

      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
        <FadeIn delay={0.05}>
          <h2 className="zine-mega text-[clamp(3.5rem,11vw,10rem)]">
            More things
            <br />
            <span className="relative inline-block">
              I&apos;ve built
              <ScribbleCircle className="absolute -inset-x-6 -inset-y-4 h-[calc(100%+2rem)] w-[calc(100%+3rem)] text-hot" delay={0.5} />
            </span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} className="relative">
          <Link
            href="/archive"
            className="group inline-flex items-center gap-3 rounded-full border-[3px] border-ink bg-void px-7 py-4 font-mono text-xs font-medium tracking-[0.14em] text-acid uppercase transition-colors hover:bg-acid hover:text-black"
          >
            See all projects
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Arrow className="pointer-events-none absolute -top-10 -left-6 hidden h-14 w-14 -rotate-12 text-ink lg:block" delay={0.9} />
        </FadeIn>
      </div>

      <FadeIn className="mt-10 max-w-2xl" delay={0.25}>
        <p className="text-base leading-relaxed font-medium md:text-lg">
          Beyond the big five: hackathon builds, prototypes, client work and weekend
          experiments — each one taught me something worth keeping.
        </p>
      </FadeIn>

      <div className="relative mt-12 flex flex-wrap justify-center gap-5 py-6 md:gap-8 md:py-10">
        {archiveSystems.map((system, index) => (
          <Sticker key={system.id} rotate={ROTATIONS[index % ROTATIONS.length]}>
            <Link
              href={getSystemPath(system.id)}
              className={`print-shadow block w-60 border-[3px] border-ink p-5 md:w-72 ${
                STICKER_STYLES[index % STICKER_STYLES.length]
              }`}
            >
              <span className="font-mono text-xs tracking-[0.14em]">{system.id} · {system.year}</span>
              <span className="zine-display mt-3 block text-4xl md:text-5xl">{system.title}</span>
              <span className="mt-4 flex flex-wrap gap-1.5">
                {system.tags.map((tag) => (
                  <span key={tag} className="tape-label text-[10px] text-ink">
                    {tag}
                  </span>
                ))}
              </span>
            </Link>
          </Sticker>
        ))}
      </div>
    </section>
  );
}
