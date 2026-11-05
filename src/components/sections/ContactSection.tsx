"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Burst, Star } from "@/components/zine/Doodles";
import { ClickSpark } from "@/components/zine/ClickSpark";
import { Shuffle } from "@/components/zine/Shuffle";
import { TapedPhoto } from "@/components/zine/TapedPhoto";
import { TornEdge } from "@/components/zine/TornEdge";
import { siteConfig } from "@/data/site";
import { zinePhotos } from "@/data/zine-photos";
import { stickerAssetSrc } from "@/lib/sticker-asset";

const SOCIAL_STYLES = ["bg-acid text-black", "bg-pink text-black", "bg-hot text-white"];
const SOCIAL_ROTATIONS = [-3, 2, -2];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-0 overflow-hidden bg-void text-white"
    >
      <TornEdge position="top" className="text-void" seed={23} />

      <div className="page-padding relative flex min-h-screen flex-col py-24 md:py-28">
        <FadeIn>
          <p className="mb-10 inline-block rotate-1 border-2 border-white/25 px-3 py-1 font-mono text-xs tracking-[0.14em] uppercase">
            07 — Last page, I promise
          </p>
        </FadeIn>

        <div className="grid flex-1 items-center gap-16 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
          <div className="relative">
            <h2 className="zine-mega text-[clamp(5.5rem,17vw,16rem)] text-white">
              <Shuffle text="SAY" />
              <br />
              <Shuffle text="HELLO" />
            </h2>
            <Star className="absolute top-0 right-0 h-14 w-14 rotate-12 text-acid md:h-24 md:w-24 lg:right-10" delay={0.4} />

            <FadeIn delay={0.2}>
              <Link
                href={`mailto:${siteConfig.email}`}
                className="mt-10 block w-fit max-w-full break-all border-b-4 border-acid pb-1 font-display text-3xl tracking-wide text-acid uppercase transition-colors hover:border-hot hover:text-hot md:text-5xl"
              >
                {siteConfig.email}
              </Link>
            </FadeIn>

            <FadeIn delay={0.3} className="mt-10 flex flex-wrap items-center gap-4">
              {siteConfig.social.map((link, i) => (
                <ClickSpark key={link.label} color="#0d0d0d">
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ rotate: `${SOCIAL_ROTATIONS[i % SOCIAL_ROTATIONS.length]}deg` }}
                    className={`wiggle-hover inline-block rounded-full border-[3px] border-white/25 px-6 py-3 font-mono text-sm font-medium tracking-[0.12em] uppercase transition-transform hover:scale-105 ${
                      SOCIAL_STYLES[i % SOCIAL_STYLES.length]
                    }`}
                  >
                    {link.label} ↗
                  </Link>
                </ClickSpark>
              ))}

              <ClickSpark color="#0d0d0d">
                <a
                  href={siteConfig.resume.href}
                  download={siteConfig.resume.filename}
                  className="inline-flex items-center gap-2 rounded-full border-[3px] border-white/25 bg-white/10 px-6 py-3 font-mono text-sm font-medium tracking-[0.12em] text-white uppercase transition-colors hover:border-acid hover:bg-acid hover:text-black"
                >
                  Resume <span aria-hidden>↓</span>
                </a>
              </ClickSpark>
            </FadeIn>

            <FadeIn delay={0.4} className="mt-10 font-mono text-xs tracking-[0.14em] uppercase">
              <span className="text-white/60">Find me in —</span> {siteConfig.location} ·{" "}
              {siteConfig.timezone}
            </FadeIn>
          </div>

          <FadeIn delay={0.35} direction="left" className="relative mx-auto w-full max-w-xs lg:max-w-none">
            <TapedPhoto
              src={zinePhotos.portrait.src ? stickerAssetSrc(zinePhotos.portrait.src) : null}
              unoptimized
              alt={zinePhotos.portrait.alt}
              rotate={4}
              aspect="aspect-[3/4]"
              grayscale
              halftone
              tape={["pink", "pink"]}
              objectPosition={zinePhotos.portrait.objectPosition}
              fallbackLabel="Portrait coming soon"
              fallbackClassName="bg-pink text-black"
              sizes="(max-width: 1024px) 80vw, 28vw"
            />
            <span className="font-marker-note absolute -bottom-9 left-3 -rotate-3 text-lg text-acid">
              hi, that&apos;s me
            </span>
            <Burst className="absolute -top-8 -right-2 h-14 w-14 text-acid" delay={0.5} />
          </FadeIn>
        </div>

        {/* Footer */}
        <div className="relative mt-24 overflow-hidden">
          <p
            aria-hidden
            className="zine-mega select-none text-center text-[clamp(7rem,30vw,28rem)] leading-[0.75] text-transparent [-webkit-text-stroke:2px_rgba(239,236,228,0.35)]"
          >
            DEKA
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-white/25 pt-6 font-mono text-xs tracking-[0.12em] uppercase">
            <span>© 2026 {siteConfig.name} — Made by hand, mostly at night</span>
            <span className="hidden md:inline">Fuelled by 16 cups of coffee</span>
            <span>Zine edition</span>
          </div>
        </div>
      </div>
    </section>
  );
}
