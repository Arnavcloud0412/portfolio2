"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Tape } from "@/components/zine/Tape";

export function systemImageSrc(id: string) {
  // Prefer WebP (compressed pipeline); PNG remains as fallback via onError callers if needed.
  return `/project-images/${id}.webp`;
}

export function useSystemImage(id: string) {
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();
    img.src = systemImageSrc(id);
    img.onload = () => {
      if (!cancelled) setAvailable(true);
    };
    img.onerror = () => {
      if (!cancelled) setAvailable(false);
    };
    return () => {
      cancelled = true;
    };
  }, [id]);

  return available;
}

type CursorPoint = {
  x: number;
  y: number;
};

type SystemImagePreviewProps = {
  id: string;
  title: string;
  visible: boolean;
  cursor?: CursorPoint | null;
  followCursor?: boolean;
};

const PREVIEW_OFFSET = 24;
const PREVIEW_MAX_WIDTH = 440;

function getCursorPreviewPosition(cursor: CursorPoint) {
  const width = Math.min(window.innerWidth * 0.92, PREVIEW_MAX_WIDTH);
  const height = width * (10 / 16) + 48;

  let left = cursor.x + PREVIEW_OFFSET;
  let top = cursor.y + PREVIEW_OFFSET;

  if (left + width > window.innerWidth - 16) {
    left = cursor.x - width - PREVIEW_OFFSET;
  }

  if (top + height > window.innerHeight - 16) {
    top = cursor.y - height - PREVIEW_OFFSET;
  }

  return {
    left: Math.max(16, Math.min(left, window.innerWidth - width - 16)),
    top: Math.max(16, Math.min(top, window.innerHeight - height - 16)),
  };
}

function SystemImageFrame({ id, title }: { id: string; title: string }) {
  return (
    <div className="relative">
      <Tape color="pink" className="-top-3 -left-4" rotate={-35} />
      <Tape color="white" className="-top-3 -right-4" rotate={35} />
      <div className="print-shadow border-[3px] border-ink bg-offwhite p-2">
        <div className="relative aspect-[16/10] overflow-hidden bg-seashell">
          <Image
            src={systemImageSrc(id)}
            alt={`${title} interface capture`}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 440px"
          />
        </div>
        <p className="mt-2 font-mono text-[10px] tracking-[0.14em] uppercase">
          Fig. {id} — {title}
        </p>
      </div>
    </div>
  );
}

export function SystemImageInline({ id, title }: { id: string; title: string }) {
  return <SystemImageFrame id={id} title={title} />;
}

export function SystemImagePreview({
  id,
  title,
  visible,
  cursor = null,
  followCursor = false,
}: SystemImagePreviewProps) {
  const useCursorPosition = followCursor && cursor;
  const position = useCursorPosition ? getCursorPreviewPosition(cursor) : null;

  return (
    <AnimatePresence>
      {visible && (!followCursor || cursor) && (
        <motion.div
          className={`system-preview pointer-events-none z-50 hidden w-[min(92vw,400px)] lg:block xl:w-[440px] ${
            useCursorPosition ? "fixed" : "absolute top-6 right-0 z-30 xl:top-4"
          }`}
          style={position ? { left: position.left, top: position.top } : undefined}
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          exit={{ opacity: 0, scale: 0.94, rotate: -2 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <SystemImageFrame id={id} title={title} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
