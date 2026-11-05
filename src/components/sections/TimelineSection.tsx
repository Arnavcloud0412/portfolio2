"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Arrow, Star } from "@/components/zine/Doodles";
import { TapedPhoto } from "@/components/zine/TapedPhoto";
import { TornEdge } from "@/components/zine/TornEdge";
import { timeline, TRAJECTORY_START } from "@/data/site";
import { zinePhotos } from "@/data/zine-photos";

function MissionClock() {
  const [elapsed, setElapsed] = useState({ years: 0, months: 0 });

  useEffect(() => {
    const start = new Date(TRAJECTORY_START);
    const now = new Date();
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    if (months < 0) {
      years--;
      months += 12;
    }
    setElapsed({ years, months });
  }, []);

  return (
    <span className="inline-block rotate-1 border-2 border-white px-3 py-1 font-mono text-xs tracking-[0.14em] uppercase">
      Clocked in: {String(elapsed.years).padStart(2, "0")}Y{" "}
      {String(elapsed.months).padStart(2, "0")}M and running
    </span>
  );
}

function parseMonthYear(part: string) {
  const parts = part.trim().split(" ");
  if (parts.length === 1) {
    return { month: null as string | null, year: parts[0] };
  }
  const year = parts[parts.length - 1];
  const month = parts.slice(0, -1).join(" ").slice(0, 3).toUpperCase();
  return { month, year };
}

function formatDateColumn(date: string) {
  const rangeMatch = date.match(/^(.+?)\s*[–—-]\s*(.+)$/);

  if (rangeMatch) {
    const start = parseMonthYear(rangeMatch[1]);
    const end = parseMonthYear(rangeMatch[2]);
    return {
      kind: "range" as const,
      startMonth: start.month,
      startYear: start.year,
      endMonth: end.month,
      endYear: end.year,
    };
  }

  const parsed = parseMonthYear(date);
  if (!parsed.month) {
    return { kind: "year-only" as const, year: parsed.year };
  }

  return { kind: "single" as const, month: parsed.month, year: parsed.year };
}

export function TimelineSection() {
  return (
    <section id="timeline" className="relative scroll-mt-0 bg-void text-white">
      <TornEdge position="top" className="text-void" seed={11} />

      <div className="section-block">
        <FadeIn>
          <p className="mb-8 inline-block -rotate-2 border border-[#cfff00]/40 bg-[#cfff00]/10 px-3 py-1 font-mono text-xs tracking-[0.14em] text-[#cfff00] uppercase">
            04 — My story so far
          </p>
        </FadeIn>

        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 md:mb-24">
          <FadeIn delay={0.05}>
            <h2 className="zine-mega text-[clamp(4.5rem,15vw,14rem)]">
              How I
              <br />
              got here
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <MissionClock />
          </FadeIn>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1fr_22rem] lg:gap-20 xl:grid-cols-[1fr_26rem]">
          <ol className="divide-y-[3px] divide-white border-y-[3px] border-white">
            {timeline.map((entry) => {
              const date = formatDateColumn(entry.date);

              return (
                <li key={entry.date + entry.role}>
                  <FadeIn>
                    <article className="grid gap-5 py-10 md:grid-cols-[9rem_1fr] md:gap-10 md:py-12">
                      <div className="zine-display leading-[0.95]">
                        {date.kind === "year-only" && (
                          <>
                            <span className="block font-mono text-xs tracking-[0.14em] opacity-70">
                              SCHOOL
                            </span>
                            <span className="block text-5xl">{date.year}</span>
                          </>
                        )}
                        {date.kind === "single" && (
                          <>
                            <span className="block font-mono text-xs tracking-[0.14em] opacity-70">
                              {date.month}
                            </span>
                            <span className="block text-5xl">{date.year}</span>
                          </>
                        )}
                        {date.kind === "range" && (
                          <>
                            <span className="block font-mono text-xs tracking-[0.14em] opacity-70">
                              {date.startMonth} {date.startYear}
                            </span>
                            <span className="block text-3xl opacity-60">↓</span>
                            <span className="block font-mono text-xs tracking-[0.14em] opacity-70">
                              {date.endMonth}
                            </span>
                            <span className="block text-5xl">{date.endYear}</span>
                          </>
                        )}
                      </div>

                      <div>
                        <p className="font-mono text-xs tracking-[0.12em] uppercase opacity-80">
                          ↳ {entry.location}
                        </p>
                        <h3 className="zine-display mt-3 text-[clamp(2rem,4vw,3.25rem)]">
                          {entry.role}
                        </h3>
                        <ul className="mt-5 max-w-2xl space-y-2 text-base leading-relaxed md:text-lg">
                          {entry.highlights.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-acid" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </FadeIn>
                </li>
              );
            })}
          </ol>

          <aside className="relative hidden lg:block">
            <div className="sticky top-32">
              <FadeIn delay={0.2} direction="left">
                <TapedPhoto
                  src={zinePhotos.trajectory.src}
                  alt={zinePhotos.trajectory.alt}
                  rotate={-3}
                  aspect="aspect-[3/4]"
                  grayscale
                  halftone
                  tape={["pink", "white"]}
                  objectPosition={zinePhotos.trajectory.objectPosition}
                  sizes="26rem"
                />
              </FadeIn>
              <span className="font-marker-note absolute -bottom-12 left-6 -rotate-3 text-xl">
                the long way round
              </span>
              <Arrow className="absolute -bottom-10 left-52 h-12 w-12 -rotate-12 text-acid" delay={0.6} />
              <Star className="absolute -top-8 -right-4 h-14 w-14 rotate-12 text-acid" delay={0.4} />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
