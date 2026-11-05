"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { Squiggle } from "@/components/zine/Doodles";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { WorkWebGLBackdrop } from "@/components/sections/WorkWebGLBackdrop";
import { allSystems } from "@/data/systems";

export function WorkSection() {
  const count = allSystems.length;

  return (
    <section id="work" className="relative scroll-mt-0 bg-black pt-10 md:pt-14">
      {/* Title stage */}
      <div className="relative isolate overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <WorkWebGLBackdrop />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black"
            aria-hidden
          />
        </div>

        <div className="section-block relative z-[1] pb-12 md:pb-16">
          <FadeIn>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
              <p className="tape-label -rotate-1">02 — Work</p>
              <p className="font-mono text-[11px] tracking-[0.18em] text-white/50 uppercase">
                Index {String(count).padStart(2, "0")} / {String(count).padStart(2, "0")} systems
              </p>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <FadeIn delay={0.05} className="lg:col-span-8">
              <h2 className="zine-display relative text-[clamp(3.25rem,12vw,9rem)] leading-[0.86] tracking-[-0.01em]">
                <span className="block text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)]">
                  WORK THAT
                </span>
                <span className="mt-1 block text-white/40 drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)] md:mt-2">
                  DIDN&apos;T
                </span>
                <span className="mt-2 inline-block bg-[#cfff00] px-3 py-1.5 text-black md:mt-3 md:px-4 md:py-2">
                  STAY LOCAL
                </span>
                <Squiggle className="mt-4 block h-3 w-36 text-hot md:h-4 md:w-48" delay={0.5} />
              </h2>
            </FadeIn>

            <FadeIn delay={0.15} className="lg:col-span-4 lg:pb-2">
              <p className="max-w-sm text-sm leading-relaxed text-white/70 md:text-base">
                {count} systems — flagship platforms through smaller builds. Keep scrolling; the
                strip moves sideways while the stage stays pinned.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Scroll-driven horizontal cards */}
      <div className="relative z-[1]">
        <WorkGallery systems={allSystems} />
      </div>
    </section>
  );
}
