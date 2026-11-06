"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { Burst, Star } from "@/components/zine/Doodles";
import { CountUp } from "@/components/zine/CountUp";
import { TornEdge } from "@/components/zine/TornEdge";
import { portfolioMetrics } from "@/data/portfolio-metrics";

const NOTES = ["and counting", "give or take", "real ones", "since day one"];

export function PortfolioMetricsSection() {
  return (
    <section
      aria-label="Portfolio metrics"
      className="metrics-field relative overflow-hidden text-white"
    >
      <TornEdge position="top" className="text-[#060706]" seed={5} />

      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_78%_15%,rgba(207,255,0,0.07),transparent_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_8%_85%,rgba(255,255,255,0.03),transparent_55%)]" />
        <div className="metrics-field__grid absolute inset-0 opacity-[0.2]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,6,0.55)_0%,rgba(6,7,6,0.18)_28%,rgba(6,7,6,0.22)_72%,rgba(6,7,6,0.65)_100%)]" />
      </div>

      <div className="section-block relative z-[1]">
        <FadeIn>
          <p className="mb-12 inline-block -rotate-2 border border-[#cfff00]/35 bg-[#cfff00]/10 px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#cfff00] uppercase md:mb-16">
            Quick maths
          </p>
        </FadeIn>

        <div className="grid gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
          {portfolioMetrics.map((metric, index) => (
            <FadeIn key={metric.label} delay={index * 0.08}>
              <div className="relative">
                <p className="metrics-value zine-display text-[#cfff00]">
                  <CountUp value={metric.value} />
                </p>
                <p className="metrics-label mt-5">{metric.label}</p>
                <p className="metrics-note mt-2.5">
                  {NOTES[index % NOTES.length]}
                </p>
                {index === 0 && (
                  <Star
                    className="absolute -top-4 right-0 h-12 w-12 rotate-12 text-[#cfff00] md:h-16 md:w-16"
                    delay={0.5}
                  />
                )}
                {index === 3 && (
                  <Burst
                    className="absolute -top-6 right-2 h-14 w-14 text-white/55"
                    delay={0.5}
                  />
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
