"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { InfoWebGLField } from "@/components/effects/InfoWebGLField";
import { Squiggle, Star } from "@/components/zine/Doodles";
import { Tape } from "@/components/zine/Tape";
import { siteConfig } from "@/data/site";

/** First rising panel after the hero postcard. */
export function QuickInfoSection() {
  return (
    <section
      id="log"
      className="info-scrapbook relative flex min-h-[100svh] scroll-mt-16 flex-col justify-center overflow-hidden bg-black text-ink"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <InfoWebGLField />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/65"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_28%_42%,transparent_15%,rgba(0,0,0,0.5)_100%)]"
          aria-hidden
        />
      </div>

      <div className="section-block relative z-[1] grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 xl:gap-24">
        <div className="relative">
          <FadeIn>
            <p className="tape-label mb-6 -rotate-2">01 — Quick info</p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <h2 className="zine-display relative max-w-[18ch] text-[clamp(2.6rem,7.2vw,5.75rem)]">
              I BUILD SOFTWARE THAT MAKES IT INTO THE{" "}
              <span className="relative inline-block bg-[#cfff00] px-2 text-black -rotate-1">
                REAL WORLD
              </span>
              .
              <Squiggle className="mt-4 block h-4 w-44 text-hot md:w-64" delay={0.55} />
            </h2>
          </FadeIn>

          <FadeIn delay={0.18}>
            <div className="info-scrapbook__copy mt-10 max-w-2xl space-y-5 border-l-[3px] border-[#cfff00]/70 pl-5 text-base leading-relaxed md:pl-6 md:text-lg">
              <p>
                I design and ship production software end to end — full-stack systems, AI/ML
                features and the ops glue that keeps them honest once they leave the laptop.
              </p>
              <p>
                The through-line is deployment in the wild: campuses, event teams, research
                groups and govtech partners who need tools that survive real users, real data
                and real deadlines.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Field pass / operator card */}
        <FadeIn delay={0.32} direction="left" className="relative flex items-center lg:pt-4">
          <div className="relative mx-auto w-full max-w-[22rem] -rotate-1 md:max-w-[24rem]">
            <Tape color="pink" className="-top-3 left-[22%] z-30" rotate={-8} />

            <article className="info-pass print-shadow relative overflow-hidden border-[3px] border-[#cfff00] bg-[#0a0a0a] text-ink">
              <div className="info-pass__texture pointer-events-none absolute inset-0" aria-hidden />

              {/* Header strip */}
              <div className="relative z-[1] flex items-center justify-between gap-3 border-b-[3px] border-[#cfff00] bg-[#cfff00] px-4 py-2.5 text-black">
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase">Operator pass</p>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase">No. AD-25</p>
              </div>

              <div className="relative z-[1] p-5 md:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
                      Issued to
                    </p>
                    <h3 className="zine-display mt-1 text-[clamp(2rem,5vw,2.75rem)] leading-[0.9] text-white">
                      {siteConfig.name.toUpperCase()}
                    </h3>
                    <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-[#cfff00] uppercase">
                      {siteConfig.tagline}
                    </p>
                  </div>
                  <div
                    className="flex h-16 w-14 shrink-0 items-center justify-center border-[3px] border-white/25 bg-white/5 font-display text-2xl text-[#cfff00]"
                    aria-hidden
                  >
                    {siteConfig.initials}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/15 pt-5">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.18em] text-white/40 uppercase">
                      Station
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">{siteConfig.location}</p>
                    <p className="mt-0.5 font-mono text-[10px] text-white/40">
                      {siteConfig.coordinates.lat}
                      <br />
                      {siteConfig.coordinates.lon}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.18em] text-white/40 uppercase">
                      Shift
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">IST · late nights</p>
                    <p className="mt-0.5 font-mono text-[10px] text-white/40">GMT+5:30</p>
                  </div>
                  <div className="col-span-2">
                    <p className="font-mono text-[9px] tracking-[0.18em] text-white/40 uppercase">
                      Clearance
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {["Full-stack", "AI / ML", "Live deploy"].map((tag) => (
                        <span
                          key={tag}
                          className="border border-white/20 bg-white/5 px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-white/85 uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-end justify-between gap-3 border-t-[3px] border-[#cfff00]/80 pt-4">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.18em] text-white/40 uppercase">
                      Status
                    </p>
                    <p className="mt-1 inline-block bg-[#cfff00] px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.14em] text-black uppercase">
                      {siteConfig.status} · shipping
                    </p>
                  </div>
                  <p className="font-mono text-[9px] leading-none tracking-[0.08em] text-white/35">
                    AD
                    <br />
                    2005
                  </p>
                </div>
              </div>

              {/* Perforation marks */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 left-0 flex w-3 flex-col justify-between py-3"
                aria-hidden
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className="mx-auto block h-1.5 w-1.5 rounded-full bg-black" />
                ))}
              </div>
            </article>

            <Star className="absolute -right-7 -bottom-8 h-14 w-14 rotate-12 text-hot" delay={0.8} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
