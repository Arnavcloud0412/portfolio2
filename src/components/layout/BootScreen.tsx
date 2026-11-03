"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";
import { PageReadyContext } from "@/components/layout/page-ready";
import { siteConfig } from "@/data/site";
import { heroMotion } from "@/lib/hero-motion";
import { stickerAssetSrc } from "@/lib/sticker-asset";
import { setScrollLocked } from "@/lib/scroll";

const CRITICAL_IMAGES = [stickerAssetSrc()];

const MIN_SPLASH_MS = 320;
const MAX_SPLASH_MS = 1800;
const FAILSAFE_MS = 2800;

function lockPage() {
  document.documentElement.classList.add("boot-lock");
  setScrollLocked(true);
}

function unlockPage() {
  document.documentElement.classList.remove("boot-lock");
  setScrollLocked(false);
}

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = "async";
    const done = () => resolve();
    img.onload = done;
    img.onerror = done;
    img.src = src;
  });
}

async function waitForFonts() {
  try {
    await document.fonts.ready;
  } catch {
    /* ignore */
  }
}

function BootCover({ progress }: { progress: number }) {
  const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));
  const ready = pct >= 100;
  const [first, ...rest] = siteConfig.name.split(" ");
  const last = rest.join(" ");

  return (
    <>
      <div className="grain-overlay boot-grain boot-grain-static" aria-hidden />
      <p className="sr-only" role="status">
        {ready ? "Page ready" : "Loading the page"}
      </p>

      <div className="relative z-10 flex h-full flex-col" aria-hidden>
        <div className="flex items-center justify-between px-5 pt-5 font-mono text-[11px] tracking-[0.18em] uppercase md:px-10 md:pt-7">
          <span>Issue 01</span>
          <span className="hidden md:inline">{siteConfig.tagline}</span>
          <span>{siteConfig.location}</span>
        </div>

        <div className="flex flex-1 flex-col justify-end px-5 pb-8 md:px-10 md:pb-12">
          <p className="font-marker-note -rotate-2 text-3xl text-hot md:text-5xl">
            {ready ? "all set." : "one sec —"}
          </p>
          <p className="zine-mega mt-4 text-[clamp(4.75rem,18vw,11rem)] leading-[0.82]">
            <span className="block">{first}</span>
            {last ? <span className="block">{last}</span> : null}
          </p>

          <div className="mt-8 md:mt-10">
            <div className="mb-3 flex items-baseline justify-between gap-4 font-mono text-xs tracking-[0.16em] uppercase">
              <span>{ready ? "Ready" : "Loading"}</span>
              <span className="text-4xl leading-none tabular-nums md:text-6xl">
                {String(pct).padStart(3, "0")}
              </span>
            </div>
            <div className="h-5 border-[3px] border-ink bg-offwhite">
              <div className="h-full bg-ink transition-[width] duration-300 ease-out" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function BootScreen({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(true);
  const [pageReady, setPageReady] = useState(false);

  useEffect(() => {
    if (open) lockPage();
    else unlockPage();
  }, [open]);

  useEffect(() => {
    let cancelled = false;
    const started = performance.now();
    let progressTimer = 0;

    const bumpProgress = () => {
      if (cancelled) return;
      const elapsed = performance.now() - started;
      const target = Math.min(0.94, 1 - Math.exp(-elapsed / 700));
      setProgress((prev) => (target > prev ? target : prev));
      progressTimer = window.setTimeout(bumpProgress, 120);
    };
    bumpProgress();

    const finish = () => {
      if (cancelled) return;
      window.clearTimeout(progressTimer);
      setProgress(1);
      setPageReady(true);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (!cancelled) setOpen(false);
        });
      });
    };

    const run = async () => {
      await Promise.race([
        Promise.all([waitForFonts(), Promise.all(CRITICAL_IMAGES.map(preloadImage)), wait(MIN_SPLASH_MS)]),
        wait(MAX_SPLASH_MS),
      ]);
      if (cancelled) return;

      const remain = Math.max(0, MIN_SPLASH_MS - (performance.now() - started));
      if (remain > 0) await wait(remain);
      if (cancelled) return;

      finish();
    };

    const failsafe = window.setTimeout(finish, FAILSAFE_MS);

    void run();

    return () => {
      cancelled = true;
      window.clearTimeout(progressTimer);
      window.clearTimeout(failsafe);
      unlockPage();
    };
  }, []);

  return (
    <>
      {/* `pageReady` flips before the overlay fades so hero motion can overlap the crossfade. */}
      <PageReadyContext.Provider value={pageReady}>
        <div inert={open ? true : undefined}>{children}</div>
      </PageReadyContext.Provider>
      <AnimatePresence>
        {open ? (
          <motion.div
            key="boot"
            className="boot-overlay fixed inset-0 z-[100] overflow-hidden bg-acid text-ink will-change-[opacity]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0.12 : heroMotion.bootExitDurationS,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <BootCover progress={progress} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
