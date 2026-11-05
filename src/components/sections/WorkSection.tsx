"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { FadeIn } from "@/components/motion/FadeIn";
import { Tape } from "@/components/zine/Tape";
import { flagshipSystems, getSystemPath, type SystemDetail } from "@/data/systems";

const THEMES = [
  { bg: "bg-void", text: "text-white", stroke: "[-webkit-text-stroke:2px_rgba(255,255,255,0.35)]", tape: "yellow" as const },
  { bg: "bg-[#121212]", text: "text-white", stroke: "[-webkit-text-stroke:2px_rgba(207,255,0,0.45)]", tape: "white" as const },
  { bg: "bg-void", text: "text-[#cfff00]", stroke: "[-webkit-text-stroke:2px_rgba(207,255,0,0.35)]", tape: "yellow" as const },
  { bg: "bg-[#0a0a0a]", text: "text-white", stroke: "[-webkit-text-stroke:2px_rgba(255,255,255,0.3)]", tape: "pink" as const },
  { bg: "bg-[#141414]", text: "text-white", stroke: "[-webkit-text-stroke:2px_#cfff00]", tape: "yellow" as const },
];

function stackOf(system: SystemDetail) {
  return [...system.technologies.frontend, ...system.technologies.backend].slice(0, 5);
}

/** Screenshot in a taped, bordered frame. Falls back to a colour block if the file is missing. */
function Shot({
  system,
  tape,
  className = "",
}: {
  system: SystemDetail;
  tape: "white" | "pink" | "yellow";
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`rounded-xl border-[3px] border-ink bg-offwhite p-1.5 shadow-[8px_8px_0_rgba(13,13,13,0.9)] transition-transform duration-500 ease-out group-hover/card:-translate-y-1.5 group-hover/card:rotate-0 group-hover/card:scale-[1.02] ${className}`}
    >
      <Tape color={tape} className="-top-3 left-10" rotate={-8} />
      <div className="absolute inset-1.5 overflow-hidden rounded-md bg-void/10">
        {failed ? (
          <div className="flex h-full min-h-40 w-full flex-col items-center justify-center gap-1 bg-acid p-4 text-center text-black">
            <span className="zine-display text-6xl">{system.id}</span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase">Screenshot coming</span>
          </div>
        ) : (
          <Image
            src={`/project-images/${system.id}.png`}
            alt={`${system.title} interface`}
            fill
            sizes="(max-width: 1024px) 90vw, 55vw"
            loading="lazy"
            fetchPriority="low"
            onError={() => setFailed(true)}
            className="object-cover object-top"
          />
        )}
      </div>
    </div>
  );
}

/** One card of the deck. Sticks near the top and shrinks slightly as later cards cover it. */
function DeckCard({
  system,
  index,
  total,
  progress,
}: {
  system: SystemDetail;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const theme = THEMES[index % THEMES.length];
  const flip = index % 2 === 1;
  const rotate = flip ? "rotate-1" : "-rotate-1";

  const target = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(progress, [index / total, 1], [1, reduce ? 1 : target]);

  return (
    <div
      className="lg:sticky"
      style={{ top: `calc(6rem + ${index * 1.1}rem)` }}
    >
      <motion.article
        style={{ scale, transformOrigin: "50% 0%" }}
        className={`group/card relative overflow-hidden rounded-[2rem] border-[3px] border-ink ${theme.bg} ${theme.text} shadow-[0_-12px_0_rgba(13,13,13,0.08)] lg:h-[31rem]`}
      >
        <div className="grid h-full gap-6 p-5 md:p-8 lg:grid-cols-12 lg:gap-10">
          <div
            className={`flex min-w-0 flex-col justify-between gap-6 lg:col-span-5 ${flip ? "lg:order-2" : ""}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`zine-display text-7xl leading-[0.8] text-transparent md:text-8xl ${theme.stroke}`}
              >
                {system.id}
              </span>
              <span className="rounded-full border-2 border-current px-3 py-1 font-mono text-xs tracking-[0.12em]">
                {system.year}
              </span>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5">
                {system.tags.map((tag) => (
                  <span key={tag} className="tape-label text-[10px]">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="zine-display mt-4 text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.9]">
                {system.title}
              </h3>
              <p className="mt-4 line-clamp-3 max-w-md text-sm leading-relaxed font-medium md:text-base">
                {system.description}
              </p>
              <p className="mt-4 font-mono text-[11px] tracking-[0.1em] uppercase opacity-80">
                {stackOf(system).join(" · ")}
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-3 rounded-full bg-offwhite py-2 pr-2 pl-5 font-mono text-xs font-bold tracking-[0.12em] text-ink uppercase transition-colors group-hover/card:bg-acid group-hover/card:text-black">
              Read the story
              <span
                aria-hidden
                className="flex h-9 w-9 items-center justify-center rounded-full bg-void text-base text-white transition-transform duration-300 group-hover/card:rotate-45"
              >
                ↗
              </span>
            </span>
          </div>

          <div
            className={`relative aspect-[16/10] w-full lg:aspect-auto lg:min-h-0 lg:col-span-7 ${flip ? "lg:order-1" : ""}`}
          >
            <Shot system={system} tape={theme.tape} className={`absolute inset-0 ${rotate}`} />
          </div>
        </div>

        <Link
          href={getSystemPath(system.id)}
          aria-label={`Read the story of ${system.title}`}
          className="absolute inset-0 z-30 rounded-[2rem] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-current"
        />
      </motion.article>
    </div>
  );
}

export function WorkSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="work" className="relative scroll-mt-0 bg-seashell">
      <div className="section-block pb-10 md:pb-14">
        <FadeIn>
          <p className="tape-label mb-6 rotate-1">02 — Selected work</p>
        </FadeIn>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <FadeIn delay={0.05}>
            <h2 className="zine-mega text-[clamp(4.5rem,15vw,14rem)]">
              Stuff I&apos;ve
              <br />
              <span className="inline-block bg-[#cfff00] px-3 text-black">shipped</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="font-mono text-sm tracking-[0.14em] uppercase">
              [ 5 big ones · 11 in total ]
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.15}>
          <p className="mt-10 max-w-2xl text-base leading-relaxed font-medium md:text-lg">
            Five projects I&apos;d show you first — the ones that went live, stayed live, and
            had real people depending on them. Keep scrolling, the cards pile up. Tap any one
            for the full story.
          </p>
        </FadeIn>
      </div>

      <div className="page-padding pb-20 md:pb-28">
        <div ref={listRef} className="flex flex-col gap-5 lg:gap-[22vh]">
          {flagshipSystems.map((system, index) => (
            <DeckCard
              key={system.id}
              system={system}
              index={index}
              total={flagshipSystems.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
