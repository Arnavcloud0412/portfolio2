"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Lottie, LottieSubscription, type LottieHandle } from "lottie-react";
import { ReactNode, useEffect, useRef, useState } from "react";
import {
  HANDWRITE_END_S,
  HandwrittenName,
} from "@/components/layout/HandwrittenName";
import { PageReadyContext } from "@/components/layout/page-ready";
import { heroMotion } from "@/lib/hero-motion";
import { stickerAssetSrc } from "@/lib/sticker-asset";
import { setScrollLocked } from "@/lib/scroll";

// Prefetch the LCP hero WebP during boot — stickers / cutouts can warm after.
const CRITICAL_IMAGES = ["/mountain-peak.webp", "/mountain-peak-mobile.webp"];
const LOTTIE_SRC = "/loading-animation.json?v=6";

/** Lottie ~6.4s + handwriting hold; ceiling if complete never fires. */
const FAILSAFE_MS = 15000;

function lockPage() {
  document.documentElement.classList.add("boot-lock");
  setScrollLocked(true);
}

function unlockPage() {
  document.documentElement.classList.remove("boot-lock");
  setScrollLocked(false);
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

function BootCover({
  reduceMotion,
  onComplete,
}: {
  reduceMotion: boolean | null;
  onComplete: () => void;
}) {
  const lottieRef = useRef<LottieHandle>(null);
  const completedRef = useRef(false);
  const startedAtRef = useRef(0);
  const holdTimerRef = useRef<number | null>(null);

  const markComplete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  /** Wait out the handwriting hold even if Lottie finished first. */
  const finishAfterHandwrite = () => {
    if (completedRef.current) return;
    if (reduceMotion) {
      markComplete();
      return;
    }
    const elapsedS = (performance.now() - startedAtRef.current) / 1000;
    const waitMs = Math.max(0, (HANDWRITE_END_S - elapsedS) * 1000);
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(markComplete, waitMs);
  };

  useEffect(() => {
    startedAtRef.current = performance.now();
    return () => {
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      lottieRef.current?.pause();
      markComplete();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire once when reduced motion is known
  }, [reduceMotion]);

  return (
    <>
      <p className="sr-only" role="status">
        Loading the page
      </p>

      <div className="boot-stage absolute inset-0 overflow-hidden" aria-hidden>
        {/*
          Lottie is 1280×720. On tall phones, cover + slight zoom crops letterbox
          so the framed screen fills the viewport without black bars.
        */}
        <div className="boot-lottie absolute inset-0 flex items-center justify-center">
          <Lottie
            lottieRef={lottieRef}
            src={LOTTIE_SRC}
            loop={false}
            autoplay={!reduceMotion}
            className="boot-lottie__anim h-full w-full"
            rendererSettings={{
              preserveAspectRatio: "xMidYMid slice",
            }}
            subscriptions={{
              [LottieSubscription.complete]: finishAfterHandwrite,
            }}
          />
        </div>
        {/* After logo exits (~3.77s): Ananda handwriting + ~1.5s hold */}
        <HandwrittenName play={!reduceMotion} />
      </div>
    </>
  );
}

export function BootScreen({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [pageReady, setPageReady] = useState(false);
  const [assetsReady, setAssetsReady] = useState(false);
  const [animDone, setAnimDone] = useState(false);

  useEffect(() => {
    if (open) lockPage();
    else unlockPage();
  }, [open]);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      await Promise.all([
        waitForFonts(),
        Promise.all(CRITICAL_IMAGES.map(preloadImage)),
      ]);
      if (!cancelled) setAssetsReady(true);
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!assetsReady || !animDone) return;

    setPageReady(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setOpen(false);
      });
    });
  }, [assetsReady, animDone]);

  useEffect(() => {
    const failsafe = window.setTimeout(() => {
      setAssetsReady(true);
      setAnimDone(true);
    }, FAILSAFE_MS);

    return () => {
      window.clearTimeout(failsafe);
      unlockPage();
    };
  }, []);

  return (
    <>
      <PageReadyContext.Provider value={pageReady}>
        <div inert={open ? true : undefined}>{children}</div>
      </PageReadyContext.Provider>
      <AnimatePresence>
        {open ? (
          <motion.div
            key="boot"
            className="boot-overlay fixed inset-0 z-[100] overflow-hidden bg-black will-change-[opacity]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0.12 : heroMotion.bootExitDurationS,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <BootCover
              reduceMotion={reduceMotion}
              onComplete={() => setAnimDone(true)}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
