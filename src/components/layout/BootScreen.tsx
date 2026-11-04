"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Lottie, LottieSubscription, type LottieHandle } from "lottie-react";
import { ReactNode, useEffect, useRef, useState } from "react";
import { PageReadyContext } from "@/components/layout/page-ready";
import { heroMotion } from "@/lib/hero-motion";
import { stickerAssetSrc } from "@/lib/sticker-asset";
import { setScrollLocked } from "@/lib/scroll";

const CRITICAL_IMAGES = [stickerAssetSrc(), "/mountain-peak.png", "/mountain-only.png"];
const LOTTIE_SRC = "/loading-animation.json?v=4";

/** Animation is ~6.4s; keep a ceiling if complete never fires. */
const FAILSAFE_MS = 12000;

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

  const markComplete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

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

      <div className="absolute inset-0" aria-hidden>
        <Lottie
          lottieRef={lottieRef}
          src={LOTTIE_SRC}
          loop={false}
          autoplay={!reduceMotion}
          className="h-full w-full"
          rendererSettings={{
            preserveAspectRatio: "xMidYMid slice",
          }}
          subscriptions={{
            [LottieSubscription.complete]: markComplete,
          }}
        />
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
