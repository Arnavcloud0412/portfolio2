"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { Burst, Star } from "@/components/zine/Doodles";
import { CountUp } from "@/components/zine/CountUp";
import { TornEdge } from "@/components/zine/TornEdge";
import { portfolioMetrics } from "@/data/portfolio-metrics";

const NOTES = ["and counting", "give or take", "real ones", "since day one"];

export function PortfolioMetricsSection() {
  return (
    <section aria-label="Portfolio metrics" className="relative bg-void text-white">
      <TornEdge position="top" className="text-void" seed={5} />

      <div className="section-block relative">
        <FadeIn>
          <p className="mb-10 inline-block -rotate-2 border border-white/25 bg-white/5 px-3 py-1 font-mono text-xs tracking-[0.14em] text-[#cfff00] uppercase">
            Quick maths
          </p>
        </FadeIn>

        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioMetrics.map((metric, index) => (
            <FadeIn key={metric.label} delay={index * 0.08}>
              <div className="relative">
                <p className="zine-display text-[clamp(5rem,12vw,10rem)] leading-[0.85] text-[#cfff00]">
                  <CountUp value={metric.value} />
                </p>
                <p className="font-marker-note mt-3 text-xl text-white md:text-2xl">{metric.label}</p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">
                  {NOTES[index % NOTES.length]}
                </p>
                {index === 0 && (
                  <Star className="absolute -top-4 right-0 h-12 w-12 rotate-12 text-[#cfff00] md:h-16 md:w-16" delay={0.5} />
                )}
                {index === 3 && (
                  <Burst className="absolute -top-6 right-2 h-14 w-14 text-white/70" delay={0.5} />
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
