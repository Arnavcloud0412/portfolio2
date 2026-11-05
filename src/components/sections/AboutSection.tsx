"use client";

import { CockpitIllustration } from "@/components/illustrations/Illustrations";
import { FadeIn } from "@/components/motion/FadeIn";
import { Arrow, ScribbleCircle } from "@/components/zine/Doodles";
import { Tape } from "@/components/zine/Tape";
import { siteConfig } from "@/data/site";

export function AboutSection() {
  return (
    <section id="about" className="section-block relative scroll-mt-0 overflow-hidden bg-seashell">
      <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <FadeIn>
            <p className="tape-label mb-6 -rotate-1">06 — About me</p>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h2 className="zine-mega mb-8 text-[clamp(4rem,11vw,9.5rem)] md:mb-10">
              Hi, I&apos;m
              <br />
              <span className="relative inline-block bg-[#cfff00] px-3 text-black -rotate-1">Arnav</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="about-bio max-w-[38rem]">
              <p className="about-bio-lead">
                I&apos;m a{" "}
                <span className="about-bio-mark about-bio-mark-acid">
                  software engineer and researcher
                </span>{" "}
                who likes building tools for messy, real-world problems — running a college fest,
                approving internships, mapping a city.
              </p>

              <p>
                Along the way there have been a few experiments that never made it past prototype,
                and I love those too. I care about software that survives contact with real people:{" "}
                <span className="about-bio-mark about-bio-mark-pink">zero duplicate receipts</span>,
                approval flows that actually work, and notes that help the next team pick things up.
              </p>

              <p className="about-bio-closing">
                Quiet systems, documented properly. Right now I&apos;m looking after the projects
                above, writing up what I&apos;ve learned, and open to select engineering projects.
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.3} direction="left" className="relative">
          <div className="relative mx-auto max-w-md -rotate-2">
            <Tape color="pink" className="-top-3 -left-5" rotate={-38} />
            <Tape color="white" className="-top-3 -right-5" rotate={38} />
            <div className="print-shadow border-[3px] border-ink bg-offwhite p-5 md:p-6">
              <CockpitIllustration />
              <p className="mt-5 border-t-[3px] border-ink pt-3 font-mono text-[11px] tracking-[0.14em] uppercase">
                Fig. 06 — My desk, roughly · {siteConfig.location}
              </p>
            </div>

            {/* Stamp */}
            <div className="absolute -right-6 -bottom-10 flex h-32 w-32 rotate-12 items-center justify-center rounded-full border-[3px] border-hot bg-seashell/80 p-3 text-center text-hot md:h-36 md:w-36">
              <span className="font-mono text-[11px] leading-tight font-medium tracking-[0.12em] uppercase">
                Mostly
                <br />
                nocturnal
                <br />
                <span className="text-[9px] tracking-[0.2em]">
                  {siteConfig.coordinates.lat}
                </span>
              </span>
              <ScribbleCircle className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] text-hot" delay={0.7} />
            </div>
            <span className="font-marker-note absolute -bottom-10 left-4 -rotate-3 text-lg">
              where the magic happens
            </span>
            <Arrow className="absolute -bottom-12 left-44 hidden h-12 w-12 rotate-[-25deg] text-ink md:block" delay={0.9} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
