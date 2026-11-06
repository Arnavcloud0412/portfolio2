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
import { useIsMobile } from "@/hooks/useMediaQuery";
import { HERO_EASE, heroMotion } from "@/lib/hero-motion";
import { scrollToId } from "@/lib/scroll";

const STACK = "PYTHON / REACT / NEXT.JS / AI / POSTGRESQL";
const STACK_MOBILE = "PYTHON · REACT · AI";

/** Target postcard width in px — composition scales until bg hits this size. */
const POSTCARD_WIDTH_PX = 680;

export function HeroSection() {
  const pageReady = usePageReady();
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const lite = !!reduce || mobile;
  /** Reduced-motion only — mobile still gets a short shrink + name write. */
  const noShrink = !!reduce;
  const [motionPlay, setMotionPlay] = useState(false);
  const [scrollCue, setScrollCue] = useState(false);
  const [fogPaused, setFogPaused] = useState(false);
  const [postcardScale, setPostcardScale] = useState(0.28);

  const trackRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth || 1280;
      // Below postcard target width, desktop formula clamps to 1 (no shrink).
      // Mobile needs a real card scale so ~2 scrolls still read as a shrink.
      if (w < 768) {
        setPostcardScale(0.78);
        return;
      }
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
    noShrink ? [1, 1, 1] : [1, postcardScale, postcardScale]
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

  // Desktop: stroke-write with shrink. Mobile shows a static filled name.
  const signatureDraw = useTransform(scrollYProgress, [0.28, 0.5], [0, 1]);

  // Fog keeps drifting while the hero still fills the viewport; pause only once shrink is underway.
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (noShrink) {
      setFogPaused(false);
      return;
    }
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
        noShrink
          ? "h-[100svh] min-h-[100svh]"
          : mobile
            ? "h-[200vh]"
            : "h-[360vh]"
      } ${fogPaused ? "is-shrinking" : ""}`}
    >
      <div className="sticky top-0 z-0 flex h-[100svh] min-h-[100svh] items-center justify-center overflow-hidden bg-black">
        <HeroTopoBackground />

        <motion.div
          className="hero-postcard relative z-10 h-full w-full origin-center overflow-hidden will-change-transform"
          style={{
            scale: noShrink ? 1 : scale,
            borderRadius: noShrink ? 0 : radius,
            boxShadow: noShrink ? undefined : shadow,
            y: noShrink ? 0 : stageY,
          }}
        >
          <h1 className="sr-only">Building the next</h1>

          {/* Alegria water ripple filter — desktop only (expensive on mobile GPUs) */}
          {!lite ? (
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
          ) : null}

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
            className="hero-water pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[42%] overflow-hidden md:h-1/2"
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
                className="hero-mountain-cutout absolute bottom-[42%] left-1/2 h-[min(34vh,16rem)] w-[min(92vw,66rem)] -translate-x-1/2 md:bottom-[38%] md:h-[min(52vh,33rem)] md:w-[min(86vw,66rem)]"
                {...scenic(heroMotion.mountainDelayS, heroMotion.mountainDurationS, 72)}
              >
                <Image
                  src="/mountain-only.png"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 92vw, 66rem"
                  className="object-contain object-bottom opacity-100"
                />
              </motion.div>
            </div>
            {!lite ? <div className="hero-water-sheen absolute inset-y-0 -inset-x-[12%]" /> : null}
            <div className="hero-water-texture absolute inset-0" />
          </motion.div>

          {/* Split headline — stacked on mobile, flanking mountain on desktop */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-[18%] z-[2] flex flex-col items-center gap-3 px-3 sm:top-[14%] sm:gap-4 md:top-[10%] md:grid md:h-[40%] md:grid-cols-[1fr_minmax(3rem,22vw)_1fr] md:items-end md:gap-0 md:px-6"
            aria-hidden
            {...scenic(heroMotion.textDelayS, heroMotion.textDurationS, 36)}
          >
            <p className="w-full text-center font-display text-[clamp(3.75rem,19vw,5.75rem)] leading-[0.78] tracking-[0.04em] text-white uppercase select-none md:w-auto md:justify-self-end md:pr-0 md:text-right md:text-[clamp(3.75rem,min(16.5vw,23vh),11.5rem)] md:leading-[0.76] md:tracking-[0.02em]">
              Building
            </p>
            <span className="hidden md:block" aria-hidden />
            <p className="w-full text-center font-display text-[clamp(3.75rem,19vw,5.75rem)] leading-[0.78] tracking-[0.04em] text-[#cfff00] uppercase select-none md:w-auto md:justify-self-start md:pl-0 md:text-left md:text-[clamp(3.75rem,min(16.5vw,23vh),11.5rem)] md:leading-[0.76] md:tracking-[0.02em]">
              The&nbsp;Next
            </p>
          </motion.div>

          {/* Sharp mountain cutout */}
          <motion.div
            className="hero-mountain-cutout pointer-events-none absolute bottom-[36%] left-1/2 z-[3] h-[min(34vh,16rem)] w-[min(92vw,66rem)] -translate-x-1/2 md:bottom-[38%] md:h-[min(52vh,33rem)] md:w-[min(86vw,66rem)]"
            aria-hidden
            {...scenic(heroMotion.mountainDelayS, heroMotion.mountainDurationS, 72)}
          >
            <Image
              src="/mountain-only.png"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 92vw, 66rem"
              className="object-contain object-bottom opacity-100"
            />
          </motion.div>

          {/* Mist overlay — static on mobile; drifts on desktop while fullscreen */}
          <motion.div
            className="hero-waterline-fog pointer-events-none absolute inset-x-0 top-[52%] z-[4] h-[min(22vh,12rem)] -translate-y-[50%] md:top-1/2 md:h-[min(34vh,22rem)]"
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
              className={`absolute top-0 flex w-max ${
                lite
                  ? "left-1/2 -translate-x-1/2"
                  : motionPlay
                    ? "hero-fog-drift left-0 will-change-transform"
                    : "left-0"
              }`}
            >
              {(lite ? [0] : [0, 1]).map((i) => (
                <div
                  key={i}
                  className={`relative h-[min(22vh,12rem)] w-[min(96vw,70rem)] shrink-0 md:h-[min(34vh,22rem)] md:w-[min(92vw,70rem)] ${
                    lite ? "" : "mr-[22vw]"
                  }`}
                >
                  <Image
                    src="/mountain-base-mist-overlay.png"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 96vw, 70rem"
                    className="object-contain object-bottom opacity-45 md:opacity-55"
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
              className={`absolute inset-x-4 bottom-[8.5rem] z-30 flex justify-center md:inset-x-auto md:bottom-40 md:left-10 md:w-[24rem] md:justify-start lg:left-16 xl:left-20 ${
                fogPaused ? "pointer-events-none" : "pointer-events-auto"
              }`}
              {...enter(heroMotion.uiDelayS, 14)}
            >
              <div className="flex w-full max-w-[22rem] gap-0 md:gap-2.5">
                <span
                  className="mt-1 hidden w-px shrink-0 self-stretch bg-[#cfff00]/80 md:block"
                  aria-hidden
                />
                <div className="hero-bio hero-bio--frost min-w-0 w-full rounded-2xl border border-white/18 bg-white/[0.08] px-4 py-4 text-center shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md backdrop-saturate-150 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-0 md:text-left md:shadow-none md:backdrop-blur-none md:backdrop-saturate-100">
                  <p className="hero-bio-tag">[ {siteConfig.tagline} ]</p>
                  <p className="hero-bio-copy mx-auto max-w-[18.5rem] text-[0.8125rem] leading-snug sm:max-w-[22rem] sm:text-[0.9375rem] sm:leading-[1.65] md:mx-0">
                    I build software people <em className="hero-bio-em">actually use</em> — platforms
                    for events, colleges and govtech.
                    <span className="hidden sm:inline">
                      {" "}
                      Mostly written after midnight, always shipped before the deadline.
                    </span>
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5 md:mt-6 md:justify-start md:gap-3">
                    {mobile ? (
                      <button
                        type="button"
                        onClick={() => scrollToId("work")}
                        className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#cfff00] px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.16em] text-black uppercase shadow-[0_0_0_1px_rgba(207,255,0,0.35),0_8px_24px_rgba(207,255,0,0.22)] active:scale-[0.98] sm:flex-none"
                      >
                        See my work
                        <span aria-hidden className="text-sm leading-none">
                          ↗
                        </span>
                      </button>
                    ) : (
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
                    )}
                    <button
                      type="button"
                      onClick={() => scrollToId("contact")}
                      className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-white/10 px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-sm transition-colors hover:border-[#cfff00] hover:bg-[#cfff00]/10 hover:text-[#cfff00] active:scale-[0.98] sm:flex-none md:border-white/45 md:bg-transparent md:px-5 md:py-3 md:text-[11px] md:font-medium md:tracking-[0.14em] md:backdrop-blur-none md:py-3.5 md:text-xs"
                    >
                      Say hi
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className={`absolute inset-x-4 bottom-4 z-30 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5 sm:grid sm:grid-cols-3 md:inset-x-10 lg:inset-x-16 xl:inset-x-20 ${
                fogPaused ? "pointer-events-none" : "pointer-events-auto"
              }`}
              {...enter(heroMotion.chromeDelayS, 8)}
            >
              <p className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.14em] text-white/60 uppercase sm:gap-2 sm:justify-self-start sm:text-[10px] md:text-[11px]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3 w-3 shrink-0 text-[#cfff00] sm:h-3.5 sm:w-3.5"
                  aria-hidden
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c2.8 3.2 2.8 14.8 0 18M12 3c-2.8 3.2-2.8 14.8 0 18" />
                </svg>
                Mumbai
                <span className="hidden sm:inline">, India</span>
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
                  {scrollCue && !lite && !fogPaused ? (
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

              <p className="max-w-[11rem] text-right font-mono text-[8px] leading-relaxed tracking-[0.1em] text-white/50 uppercase sm:max-w-none sm:justify-self-end sm:text-[10px] md:text-[11px]">
                {mobile ? STACK_MOBILE : STACK}
              </p>
            </motion.div>
          </div>
        </motion.div>

        {!noShrink ? (
          <motion.div
            className="pointer-events-none absolute inset-0 z-40"
            style={{ y: stageY }}
          >
            <HeroPostcardSignature
              drawProgress={signatureDraw}
              postcardWidthPx={POSTCARD_WIDTH_PX}
              staticFill={mobile}
            />
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}

