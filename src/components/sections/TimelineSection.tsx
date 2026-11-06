"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import Particles from "@/components/effects/Particles";
import { TornEdge } from "@/components/zine/TornEdge";
import { timeline, TRAJECTORY_START } from "@/data/site";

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
    <span className="inline-block -rotate-1 border border-[#cfff00]/35 bg-[#cfff00]/10 px-3.5 py-2 font-mono text-[11px] tracking-[0.18em] text-[#cfff00] uppercase md:text-xs">
      Clocked in · {String(elapsed.years).padStart(2, "0")}Y{" "}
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
    <section id="timeline" className="timeline-field relative scroll-mt-0 overflow-x-clip text-white">
      <TornEdge position="top" className="text-[#060706]" seed={11} />

      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        {/* Sticky so the denser field covers the whole timeline while it scrolls */}
        <div className="sticky top-0 h-[100svh] w-full">
          <Particles
            className="h-full w-full"
            particleColors={["#cfff00", "#e8ff66", "#f3f3ef", "#a3b84a"]}
            particleCount={220}
            particleSpread={9}
            speed={0.08}
            particleBaseSize={74}
            sizeRandomness={0.85}
            cameraDistance={20}
            alphaParticles
            glow={0.55}
            twinkle={0.35}
            depthOfField={0.18}
            connections={false}
            moveParticlesOnHover={false}
            clickBurst={false}
            disableRotation={false}
            drift="none"
            intro={false}
            opacity={0.9}
            pixelRatio={1}
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_12%_0%,rgba(207,255,0,0.04),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,6,0.2)_0%,rgba(6,7,6,0.03)_16%,rgba(6,7,6,0.04)_84%,rgba(6,7,6,0.28)_100%)]" />
      </div>

      <div className="section-block relative z-[1]">
        <FadeIn>
          <p className="mb-8 inline-block -rotate-2 border border-[#cfff00]/35 bg-[#cfff00]/10 px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#cfff00] uppercase">
            04 — My story so far
          </p>
        </FadeIn>

        <div className="mb-16 flex flex-wrap items-end justify-between gap-8 md:mb-24 md:gap-10">
          <FadeIn delay={0.05}>
            <h2 className="timeline-title zine-mega text-[clamp(3.75rem,13vw,11rem)]">
              How I
              <br />
              <span className="text-white/90">got here</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <MissionClock />
          </FadeIn>
        </div>

        <ol className="max-w-5xl border-y border-white/15">
          {timeline.map((entry, index) => {
            const date = formatDateColumn(entry.date);

            return (
              <li
                key={entry.date + entry.role}
                className="border-b border-white/12 last:border-b-0"
              >
                <FadeIn delay={Math.min(index * 0.04, 0.2)}>
                  <article className="grid gap-6 py-12 md:grid-cols-[10.5rem_minmax(0,1fr)] md:gap-12 md:py-14 lg:py-16">
                    <div className="timeline-date">
                      {date.kind === "year-only" && (
                        <>
                          <span className="timeline-date__meta">School</span>
                          <span className="timeline-date__year">{date.year}</span>
                        </>
                      )}
                      {date.kind === "single" && (
                        <>
                          <span className="timeline-date__meta">{date.month}</span>
                          <span className="timeline-date__year">{date.year}</span>
                        </>
                      )}
                      {date.kind === "range" && (
                        <>
                          <span className="timeline-date__meta">
                            {date.startMonth} {date.startYear}
                          </span>
                          <span className="timeline-date__rule" aria-hidden />
                          <span className="timeline-date__meta">{date.endMonth}</span>
                          <span className="timeline-date__year">{date.endYear}</span>
                        </>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="timeline-location">↳ {entry.location}</p>
                      <h3 className="timeline-role zine-display mt-4">
                        {entry.role}
                      </h3>
                      <ul className="timeline-highlights mt-7 max-w-2xl space-y-4">
                        {entry.highlights.map((item) => (
                          <li key={item} className="flex gap-3.5">
                            <span
                              className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#cfff00]"
                              aria-hidden
                            />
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
      </div>
    </section>
  );
}
