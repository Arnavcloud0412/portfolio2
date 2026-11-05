"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePageReady } from "@/components/layout/page-ready";
import { HeroPostcardSignature } from "@/components/sections/HeroPostcardSignature";
import { HeroTopoBackground } from "@/components/sections/HeroTopoBackground";
import { Magnet } from "@/components/zine/Magnet";
import { siteConfig } from "@/data/site";
import { HERO_EASE, heroMotion } from "@/lib/hero-motion";
import { scrollToId } from "@/lib/scroll";

const STACK = "PYTHON / REACT / NEXT.JS / AI / POSTGRESQL";

/** Target postcard width in px — composition scales until bg hits this size. */
const POSTCARD_WIDTH_PX = 680;

export function HeroSection() {
  const pageReady = usePageReady();
  const reduce = useReducedMotion();
  const [motionPlay, setMotionPlay] = useState(false);
  const [scrollCue, setScrollCue] = useState(false);
  const [fogPaused, setFogPaused] = useState(false);
  const [postcardScale, setPostcardScale] = useState(0.28);

  const trackRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth || 1280;
      setPostcardScale(Math.min(1, POSTCARD_WIDTH_PX / w));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!pageReady) return;

    if (reduce) {
      setMotionPlay(true);
      setScrollCue(true);
      return;
    }

    const motionTimer = window.setTimeout(() => setMotionPlay(true), heroMotion.startDelayMs);
    const cueTimer = window.setTimeout(() => setScrollCue(true), heroMotion.scrollCueDelayMs);

    return () => {
      window.clearTimeout(motionTimer);
      window.clearTimeout(cueTimer);
    };
  }, [pageReady, reduce]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Timeline: shrink → name write → hold completed signature → then Info sheet rises.
  const scale = useTransform(
    scrollYProgress,
    [0, 0.48, 1],
    reduce ? [1, 1, 1] : [1, postcardScale, postcardScale]
  );
  const radius = useTransform(scrollYProgress, [0, 0.32, 0.48, 1], [0, 0, 10, 10]);
  const shadow = useTransform(
    scrollYProgress,
    [0, 0.28, 0.48, 1],
    [
      "0 0 0 rgba(0,0,0,0)",
      "0 0 0 rgba(0,0,0,0)",
      "0 18px 50px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.12)",
      "0 18px 50px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.12)",
    ]
  );
  // Only nudge the stage once the Info sheet actually starts covering.
  const stageY = useTransform(scrollYProgress, [0.72, 1], [0, -48]);

  // Name finishes well before the rise window (~0.72+).
  const signatureDraw = useTransform(scrollYProgress, [0.28, 0.5], [0, 1]);

  // Fog keeps drifting while the hero still fills the viewport; pause only once shrink is underway.
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setFogPaused(value > 0.12);
  });

  const scenic = (delay: number, duration: number, y = 56) => ({
    initial: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y },
    animate: motionPlay || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: {
      duration: reduce ? 0 : duration,
      delay: motionPlay && !reduce ? delay : 0,
      ease: HERO_EASE,
    },
  });

  const enter = (delay: number, y = 12) => ({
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
      ref={trackRef}
      className={`hero-shell relative z-0 bg-black text-white ${
        reduce ? "h-[100svh] min-h-[100svh]" : "h-[360vh]"
      } ${fogPaused ? "is-shrinking" : ""}`}
    >
      <div className="sticky top-0 z-0 flex h-[100svh] min-h-[100svh] items-center justify-center overflow-hidden bg-black">
        <HeroTopoBackground />

        <motion.div
          className="hero-postcard relative z-10 h-full w-full origin-center overflow-hidden will-change-transform"
          style={{
            scale: reduce ? 1 : scale,
            borderRadius: reduce ? 0 : radius,
            boxShadow: reduce ? undefined : shadow,
            y: reduce ? 0 : stageY,
          }}
        >
          <h1 className="sr-only">Building the next</h1>

          {/* Alegria water ripple filter — applied to lower half only */}
          <svg className="pointer-events-none absolute h-0 w-0" aria-hidden>
            <defs>
              <filter id="water-ripple-filter" x="-8%" y="-15%" width="116%" height="130%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.006 0.035"
                  numOctaves="2"
                  seed="4"
                  result="waterNoise"
                >
                  <animate
                    attributeName="baseFrequency"
                    dur="9s"
                    values="0.006 0.035;0.009 0.028;0.006 0.035"
                    repeatCount="indefinite"
                  />
                </feTurbulence>
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="waterNoise"
                  scale="4"
                  xChannelSelector="R"
                  yChannelSelector="B"
                >
                  <animate attributeName="scale" dur="7s" values="3;5;3" repeatCount="indefinite" />
                </feDisplacementMap>
              </filter>
            </defs>
          </svg>

          {/* Backdrop atmosphere */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-0"
            aria-hidden
            {...scenic(heroMotion.backdropDelayS, heroMotion.backdropDurationS, 64)}
          >
            <Image
              src="/mountain-peak.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Lower-half water disturbance */}
          <motion.div
            className="hero-water pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-1/2 overflow-hidden"
            aria-hidden
            {...scenic(heroMotion.backdropDelayS + 0.08, heroMotion.backdropDurationS, 48)}
          >
            <div className="hero-water-mirror absolute inset-x-0 bottom-0 h-[100svh] w-full">
              <Image
                src="/mountain-peak.png"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
              <motion.div
                className="hero-mountain-cutout absolute bottom-[38%] left-1/2 h-[min(52vh,33rem)] w-[min(86vw,66rem)] -translate-x-1/2"
                {...scenic(heroMotion.mountainDelayS, heroMotion.mountainDurationS, 72)}
              >
                <Image
                  src="/mountain-only.png"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 86vw, 66rem"
                  className="object-contain object-bottom opacity-100"
                />
              </motion.div>
            </div>
            <div className="hero-water-sheen absolute inset-y-0 -inset-x-[12%]" />
            <div className="hero-water-texture absolute inset-0" />
          </motion.div>

          {/* Split headline */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-[12%] z-[2] grid h-[38%] grid-cols-[1fr_minmax(3rem,22vw)_1fr] items-end px-3 sm:top-[10%] sm:px-6 md:h-[40%]"
            aria-hidden
            {...scenic(heroMotion.textDelayS, heroMotion.textDurationS, 36)}
          >
            <p className="justify-self-end pr-0 text-right font-display text-[clamp(3.75rem,min(16.5vw,23vh),11.5rem)] leading-[0.76] tracking-[-0.045em] text-white uppercase select-none">
              Building
            </p>
            <span aria-hidden />
            <p className="justify-self-start pl-0 font-display text-[clamp(3.75rem,min(16.5vw,23vh),11.5rem)] leading-[0.76] tracking-[-0.045em] text-[#cfff00] uppercase select-none">
              The&nbsp;Next
            </p>
          </motion.div>

          {/* Sharp mountain cutout */}
          <motion.div
            className="hero-mountain-cutout pointer-events-none absolute bottom-[38%] left-1/2 z-[3] h-[min(52vh,33rem)] w-[min(86vw,66rem)] -translate-x-1/2"
            aria-hidden
            {...scenic(heroMotion.mountainDelayS, heroMotion.mountainDurationS, 72)}
          >
            <Image
              src="/mountain-only.png"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 86vw, 66rem"
              className="object-contain object-bottom opacity-100"
            />
          </motion.div>

          {/* Mist overlay — drifts while fullscreen; CSS pauses once shrink starts */}
          <motion.div
            className="hero-waterline-fog pointer-events-none absolute inset-x-0 top-1/2 z-[4] h-[min(34vh,22rem)] -translate-y-[50%]"
            aria-hidden
            initial={{ opacity: reduce ? 1 : 0 }}
            animate={{ opacity: motionPlay || reduce ? 1 : 0 }}
            transition={{
              duration: reduce ? 0 : heroMotion.fogDurationS,
              delay: motionPlay && !reduce ? heroMotion.fogDelayS : 0,
              ease: HERO_EASE,
            }}
          >
            <div
              className={`absolute top-0 flex w-max will-change-transform ${
                reduce
                  ? "left-1/2 -translate-x-1/2"
                  : motionPlay
                    ? "hero-fog-drift left-0"
                    : "left-0"
              }`}
            >
              {(reduce ? [0] : [0, 1]).map((i) => (
                <div
                  key={i}
                  className={`relative h-[min(34vh,22rem)] w-[min(92vw,70rem)] shrink-0 ${
                    reduce ? "" : "mr-[22vw]"
                  }`}
                >
                  <Image
                    src="/mountain-base-mist-overlay.png"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 92vw, 70rem"
                    className="object-contain object-bottom opacity-55"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* UI */}
          <div
            className={`pointer-events-none relative z-20 h-full min-h-[100svh] ${
              fogPaused ? "pointer-events-none" : ""
            }`}
          >
            <motion.div
              className={`absolute bottom-[12rem] left-5 z-30 flex w-[min(100%,22rem)] gap-3 md:bottom-40 md:left-10 md:w-[24rem] lg:left-16 xl:left-20 ${
                fogPaused ? "pointer-events-none" : "pointer-events-auto"
              }`}
              {...enter(heroMotion.uiDelayS, 14)}
            >
              <span className="mt-1 w-px shrink-0 self-stretch bg-[#cfff00]/80" aria-hidden />
              <div className="hero-bio min-w-0">
                <p className="hero-bio-tag">[ {siteConfig.tagline} ]</p>
                <p className="hero-bio-copy">
                  I build software people <em className="hero-bio-em">actually use</em> — platforms
                  for events, colleges and govtech. Mostly written after midnight, always shipped
                  before the deadline.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Magnet>
                    <button
                      type="button"
                      onClick={() => scrollToId("work")}
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#cfff00] px-5 py-3 font-mono text-[11px] font-medium tracking-[0.14em] text-black uppercase transition-transform hover:scale-[1.02] md:px-6 md:py-3.5 md:text-xs"
                    >
                      See my work
                      <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </button>
                  </Magnet>
                  <button
                    type="button"
                    onClick={() => scrollToId("contact")}
                    className="cursor-pointer rounded-full border border-white/45 px-5 py-3 font-mono text-[11px] font-medium tracking-[0.14em] text-white/90 uppercase transition-colors hover:border-[#cfff00] hover:text-[#cfff00] md:py-3.5 md:text-xs"
                  >
                    Say hi
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              className={`absolute inset-x-5 bottom-5 z-30 grid grid-cols-3 items-end gap-3 md:inset-x-10 lg:inset-x-16 xl:inset-x-20 ${
                fogPaused ? "pointer-events-none" : "pointer-events-auto"
              }`}
              {...enter(heroMotion.chromeDelayS, 8)}
            >
              <p className="flex items-center gap-2 justify-self-start font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase sm:text-[11px]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 shrink-0 text-[#cfff00]"
                  aria-hidden
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c2.8 3.2 2.8 14.8 0 18M12 3c-2.8 3.2-2.8 14.8 0 18" />
                </svg>
                Mumbai, India
              </p>

              <button
                type="button"
                onClick={() => scrollToId("log")}
                aria-label="Scroll to explore"
                className="hidden cursor-pointer flex-col items-center gap-1 justify-self-center font-mono text-[10px] tracking-[0.2em] text-white/65 uppercase transition-colors hover:text-[#cfff00] sm:flex"
              >
                <svg
                  viewBox="0 0 24 34"
                  className="h-7 w-5"
                  aria-hidden
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="2" width="18" height="30" rx="9" />
                  {scrollCue && !reduce && !fogPaused ? (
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
                <span aria-hidden className="text-[#cfff00]">
                  ↓
                </span>
              </button>

              <p className="max-w-none justify-self-end text-right font-mono text-[9px] leading-relaxed tracking-[0.12em] text-white/50 uppercase sm:text-[10px] md:text-[11px]">
                {STACK}
              </p>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 z-40"
          style={{ y: reduce ? 0 : stageY }}
        >
          <HeroPostcardSignature
            drawProgress={signatureDraw}
            postcardWidthPx={POSTCARD_WIDTH_PX}
          />
        </motion.div>
      </div>
    </section>
  );
}

