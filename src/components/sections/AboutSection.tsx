"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { Arrow, Burst } from "@/components/zine/Doodles";
import { TapedPhoto } from "@/components/zine/TapedPhoto";
import { zinePhotos } from "@/data/zine-photos";
import { stickerAssetSrc } from "@/lib/sticker-asset";

export function AboutSection() {
  return (
    <section id="about" className="section-block relative scroll-mt-0 overflow-x-clip bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,rgba(6,7,6,0.4)_0%,rgba(6,7,6,0.15)_40%,rgba(6,7,6,0.45)_100%)]"
        aria-hidden
      />
      <div className="relative z-[1] grid items-start gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20 xl:gap-24">
        <div>
          <FadeIn>
            <p className="mb-7 inline-block -rotate-1 border border-[#cfff00]/35 bg-[#cfff00]/10 px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#cfff00] uppercase">
              06 — About me
            </p>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h2 className="about-title zine-mega mb-9 text-[clamp(3.5rem,10vw,8.5rem)] md:mb-11">
              Hi, I&apos;m
              <br />
              <span className="relative inline-block bg-[#cfff00] px-3 py-1 text-black -rotate-1 md:px-4">
                Arnav
              </span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="about-bio max-w-[40rem]">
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

        <FadeIn
          delay={0.3}
          direction="left"
          className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none lg:justify-self-end"
        >
          <div className="relative">
            <TapedPhoto
              src={zinePhotos.portrait.src ? stickerAssetSrc(zinePhotos.portrait.src) : null}
              unoptimized
              alt={zinePhotos.portrait.alt}
              rotate={-2}
              aspect="aspect-[3/4]"
              grayscale
              halftone
              tape={["pink", "white"]}
              objectPosition={zinePhotos.portrait.objectPosition}
              fallbackLabel="Portrait coming soon"
              fallbackClassName="bg-pink text-black"
              sizes="(max-width: 1024px) 80vw, 28vw"
            />
            <Burst className="absolute -top-8 -right-2 h-14 w-14 text-[#cfff00]" delay={0.5} />
            <span className="font-marker-note absolute -bottom-11 left-3 -rotate-3 text-lg tracking-[0.03em] text-[#cfff00] md:text-xl">
              hi, that&apos;s me
            </span>
            <Arrow
              className="absolute -bottom-14 left-40 hidden h-12 w-12 rotate-[-25deg] text-[#cfff00] md:block"
              delay={0.9}
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
