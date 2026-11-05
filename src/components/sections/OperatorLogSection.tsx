"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { Squiggle, Star } from "@/components/zine/Doodles";
import { Tape } from "@/components/zine/Tape";
import { siteConfig } from "@/data/site";

const LOG_ENTRIES = [
  "Live platforms used by event teams, colleges and govtech projects.",
  "Hackathon builds and prototypes, each one a lesson in something new.",
  "Every project has its own page: what it does, what it runs on, what broke.",
];

export function OperatorLogSection() {
  return (
    <section id="log" className="section-block relative scroll-mt-16 overflow-hidden bg-seashell">
      <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <FadeIn>
            <p className="tape-label mb-6 -rotate-2">01 — Quick intro</p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="zine-display relative text-[clamp(2.75rem,7vw,6rem)]">
              Software that holds up when{" "}
              <span className="relative inline-block bg-[#cfff00] px-2 text-black -rotate-1">real people</span>{" "}
              show up.
              <Squiggle className="mt-3 block h-4 w-40 text-hot md:w-64" delay={0.6} />
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed md:text-lg">
              <p>
                This page is a scrapbook of everything I&apos;ve built so far — platforms used
                by real institutions, hackathon prototypes, client work and a few side quests
                that were just too fun to skip.
              </p>
              <p>
                I write each project up like a short story: what problem it solved, where it
                went live, what it&apos;s made of, and what kept it standing under real
                traffic.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <ul className="mt-10 space-y-3 border-t-[3px] border-ink pt-6">
              {LOG_ENTRIES.map((entry, i) => (
                <li key={entry} className="flex gap-4 font-mono text-xs leading-relaxed md:text-sm">
                  <span className="shrink-0 bg-void px-1.5 text-acid">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        {/* Taped ID card */}
        <FadeIn delay={0.35} direction="left" className="lg:pt-10">
          <div className="relative mx-auto max-w-sm rotate-2">
            <Tape color="pink" className="-top-3 left-1/2 -translate-x-1/2" rotate={-3} />
            <div className="print-shadow border-[3px] border-ink bg-offwhite p-6">
              <div className="mb-5 flex items-center justify-between border-b-[3px] border-ink pb-4">
                <span className="zine-display text-4xl">{siteConfig.initials}</span>
                <span className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-[#cfff00] px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-black uppercase">
                  {siteConfig.status}
                </span>
              </div>
              <dl className="space-y-4 font-mono text-xs tracking-[0.08em] uppercase">
                <div>
                  <dt className="text-ink-faint">Based in</dt>
                  <dd className="mt-1 text-sm font-medium">{siteConfig.location}</dd>
                  <dd className="mt-0.5 text-ink-faint">
                    {siteConfig.coordinates.lat} · {siteConfig.coordinates.lon}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-faint">Body clock</dt>
                  <dd className="mt-1 text-sm font-medium">{siteConfig.timezone}</dd>
                </div>
              </dl>
              <div className="mt-6 border-t-[3px] border-ink pt-3 text-center font-mono text-[10px] tracking-[0.3em]">
                ||| ||||| || ||| |||| ||| ||
              </div>
            </div>
            <Star className="absolute -right-8 -bottom-10 h-16 w-16 rotate-12 text-hot" delay={0.8} />
            <span className="font-marker-note absolute -bottom-12 left-2 -rotate-3 text-lg">
              totally official
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
