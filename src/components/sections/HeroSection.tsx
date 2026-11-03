"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePageReady } from "@/components/layout/page-ready";
import { Arrow, Chevrons, ScribbleCircle, Sparkle, Underline } from "@/components/zine/Doodles";
import { Magnet } from "@/components/zine/Magnet";
import { PressureText } from "@/components/zine/PressureText";
import { Sticker } from "@/components/zine/Sticker";
import { BoltSticker, CoffeeSticker } from "@/components/zine/Stickers";
import { TornEdge } from "@/components/zine/TornEdge";
import { siteConfig } from "@/data/site";
import { zinePhotos } from "@/data/zine-photos";
import { HERO_EASE, heroMotion } from "@/lib/hero-motion";
import { stickerAssetSrc } from "@/lib/sticker-asset";
import { scrollToId } from "@/lib/scroll";

function BrushScribble({ play }: { play: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 600 600"
      aria-hidden
      className="hero-brush pointer-events-none absolute top-1/2 left-1/2 h-[135%] w-[165%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
      initial={{ opacity: reduce ? 1 : 0 }}
      animate={{ opacity: play || reduce ? 1 : 0 }}
      transition={{ duration: reduce ? 0 : 1, delay: play && !reduce ? 0.12 : 0, ease: HERO_EASE }}
    >
      <path
        d="M110 540 C 30 390, 100 130, 290 90 C 470 55, 570 200, 450 300 C 350 385, 230 345, 300 225"
        fill="none"
        stroke="#f8f5ee"
        strokeWidth={54}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.92}
      />
      <path
        d="M400 70 C 490 30, 580 110, 548 215"
        fill="none"
        stroke="#f8f5ee"
        strokeWidth={40}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.9}
      />
      <path
        d="M60 200 C 120 150, 210 165, 250 118"
        fill="none"
        stroke="#0d0d0d"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.55}
      />
      <path
        d="M470 470 C 520 420, 570 430, 590 380"
        fill="none"
        stroke="#0d0d0d"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.55}
      />
    </motion.svg>
  );
}

export function HeroSection() {
  const pageReady = usePageReady();
  const reduce = useReducedMotion();
  /** Phase 2: motion starts after the boot overlay has faded. */
  const [motionPlay, setMotionPlay] = useState(false);
  const [pressureActive, setPressureActive] = useState(false);
  const [scrollCue, setScrollCue] = useState(false);

  useEffect(() => {
    if (!pageReady) return;

    if (reduce) {
      setMotionPlay(true);
      setPressureActive(true);
      setScrollCue(true);
      return;
    }

    const motionTimer = window.setTimeout(() => setMotionPlay(true), heroMotion.startDelayMs);
    const pressureTimer = window.setTimeout(() => setPressureActive(true), heroMotion.pressureDelayMs);
    const cueTimer = window.setTimeout(() => setScrollCue(true), heroMotion.scrollCueDelayMs);

    return () => {
      window.clearTimeout(motionTimer);
      window.clearTimeout(pressureTimer);
      window.clearTimeout(cueTimer);
    };
  }, [pageReady, reduce]);

  const enter = (delay: number, y = 10) => ({
    initial: { opacity: 0, y },
    animate: motionPlay ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: {
      duration: reduce ? 0 : heroMotion.enterDurationS,
      delay: motionPlay && !reduce ? delay : 0,
      ease: HERO_EASE,
    },
  });

  return (
    <section
      id="hero"
      className="hero-shell relative flex flex-col overflow-hidden bg-acid text-ink lg:block lg:h-[100svh] lg:min-h-[48rem]"
    >
      <motion.div {...enter(0.08, 0)} className="absolute top-[17%] left-[24%] z-10 hidden lg:block">
        <Sparkle className="h-5 w-5 text-ink" />
      </motion.div>
      <motion.div {...enter(0.14, 0)} className="absolute top-[56%] left-[2%] z-10 hidden lg:block">
        <Sparkle className="h-6 w-6 text-ink" />
      </motion.div>
      <motion.div {...enter(0.1, 0)} className="absolute top-[14%] right-[3%] z-10 hidden lg:block">
        <Sparkle className="h-4 w-4 text-ink" />
      </motion.div>
      <motion.div {...enter(0.16, 0)} className="absolute top-[47%] left-[40%] z-10 hidden lg:block">
        <Sparkle className="h-4 w-4 text-ink" />
      </motion.div>

      <div className="page-padding relative z-20 flex flex-col pt-28 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[47%] lg:pt-[6.25rem] lg:pb-[8.5rem]">
        <motion.p
          className="font-mono text-[10px] tracking-[0.12em] uppercase sm:text-xs sm:tracking-[0.16em] md:text-sm"
          {...enter(0.02, 8)}
        >
          Software{" "}
          <span className="relative inline-block px-1">
            engineer
            <ScribbleCircle
              className="absolute -inset-x-3 -inset-y-2.5 h-[calc(100%+1.25rem)] w-[calc(100%+1.5rem)] text-ink"
              strokeWidth={3}
              delay={0.35}
              play={motionPlay}
            />
          </span>{" "}
          &amp; researcher
        </motion.p>

        <motion.h1
          className="zine-mega relative mt-5 text-[clamp(5.5rem,31vw,16rem)] leading-[0.95] select-none lg:mt-9 lg:text-[clamp(5rem,min(12.5vw,20.5vh),18rem)]"
          aria-label={siteConfig.name}
          {...enter(0.06, 14)}
        >
          <span className="block">
            <PressureText text="ARNAV" active={pressureActive} />
          </span>
          <span className="relative mt-3 block md:mt-4 lg:mt-6">
            <PressureText text="DEKA" active={pressureActive} />
            <Underline
              className="absolute -bottom-5 left-0 h-5 w-[78%] text-ink md:h-6"
              delay={0.45}
              play={motionPlay}
            />
          </span>
        </motion.h1>

        <Chevrons className="absolute top-[30%] left-4 hidden h-7 w-9 text-ink lg:block" delay={0.28} play={motionPlay} />

        <motion.p
          className="mt-8 max-w-md text-lg leading-snug font-medium lg:mt-11 xl:text-xl"
          {...enter(0.12, 8)}
        >
          I build <mark className="bg-ink px-1.5 text-acid">software people actually use</mark> —
          platforms for events, colleges and govtech. Mostly written after midnight, always shipped
          before the deadline.
        </motion.p>

        <motion.div className="mt-7 flex flex-wrap items-center gap-3" {...enter(0.18, 8)}>
          <Magnet>
            <button
              type="button"
              onClick={() => scrollToId("work")}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full border-[3px] border-ink bg-ink px-7 py-4 font-mono text-xs font-medium tracking-[0.14em] text-acid uppercase transition-colors hover:bg-hot hover:text-white"
            >
              See my work
              <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </button>
          </Magnet>
          <button
            type="button"
            onClick={() => scrollToId("contact")}
            className="cursor-pointer rounded-full border-[3px] border-ink px-6 py-4 font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:bg-ink hover:text-acid"
          >
            Say hi →
          </button>
        </motion.div>
      </div>

      <motion.div
        className="hero-portrait relative z-10 mx-auto mt-14 h-[min(92vw,30rem)] w-fit lg:absolute lg:bottom-[6rem] lg:left-[34%] lg:mx-0 lg:mt-0 lg:h-[min(72svh,43vw)]"
        {...enter(0.08, 12)}
      >
        <BrushScribble play={motionPlay} />
        <Image
          src={stickerAssetSrc()}
          alt={zinePhotos.heroSticker.alt}
          width={zinePhotos.heroSticker.width}
          height={zinePhotos.heroSticker.height}
          priority
          unoptimized
          sizes="(max-width: 1024px) 90vw, 45vw"
          className="relative h-full w-auto max-w-none"
        />
      </motion.div>

      <motion.div className="absolute top-[41%] left-[36%] z-30 hidden lg:block" {...enter(0.22, 6)}>
        <Sticker rotate={-3} className="flex items-center gap-2">
          <span className="rounded-lg border-2 border-ink bg-ink px-3.5 py-2 font-mono text-xs font-medium tracking-[0.06em] whitespace-nowrap text-acid shadow-[3px_3px_0_rgba(248,245,238,0.9)]">
            hi, I&apos;m Arnav <span aria-hidden>👋</span>
          </span>
          <Arrow className="h-9 w-11 -rotate-12 text-ink" delay={0.55} play={motionPlay} />
        </Sticker>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute top-[33%] right-[24%] z-20 hidden -rotate-[8deg] lg:block"
        {...enter(0.2, 6)}
      >
        <p className="font-marker-note text-2xl leading-[0.95] uppercase xl:text-3xl">
          Open to
          <br />
          projects
        </p>
        <Arrow className="absolute top-14 -left-14 h-12 w-14 -scale-x-100 rotate-[28deg] text-ink" delay={0.5} play={motionPlay} />
      </motion.div>

      <motion.div className="absolute top-[36%] right-[4%] z-20 hidden w-11 lg:block xl:w-14" {...enter(0.24, 0)}>
        <Sticker rotate={12}>
          <BoltSticker className="h-auto w-full" />
        </Sticker>
      </motion.div>

      <motion.div
        className="absolute right-[4%] bottom-[10rem] z-50 hidden w-16 lg:block xl:w-20"
        initial={{ opacity: 0, scale: 0.92, rotate: 4 }}
        animate={motionPlay ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.92, rotate: 4 }}
        transition={{
          duration: reduce ? 0 : 0.75,
          delay: motionPlay && !reduce ? 0.28 : 0,
          ease: HERO_EASE,
        }}
      >
        <Sticker rotate={8}>
          <CoffeeSticker className="h-auto w-full" />
        </Sticker>
      </motion.div>

      <div className="relative z-30 mt-auto bg-ink text-seashell lg:absolute lg:inset-x-0 lg:bottom-0">
        <TornEdge position="top" className="text-ink" seed={7} />
        <div className="page-padding relative flex items-center justify-center py-6 lg:h-28 lg:py-0">
          <button
            type="button"
            onClick={() => scrollToId("log")}
            aria-label="Scroll to explore"
            className="flex cursor-pointer flex-col items-center gap-1 font-mono text-[10px] tracking-[0.2em] text-seashell/80 uppercase transition-colors hover:text-acid"
          >
            <svg viewBox="0 0 24 34" className="h-7 w-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="2" width="18" height="30" rx="9" />
              {scrollCue && !reduce ? (
                <motion.line
                  x1="12"
                  x2="12"
                  y1="9"
                  y2="14"
                  strokeLinecap="round"
                  animate={{ y: [0, 5, 0], opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
              ) : (
                <line x1="12" x2="12" y1="9" y2="14" strokeLinecap="round" />
              )}
            </svg>
            Scroll to explore
          </button>
        </div>
      </div>
    </section>
  );
}
