"use client";

import Image from "next/image";
import { useState } from "react";
import { Tape } from "@/components/zine/Tape";

type TapedPhotoProps = {
  /** Leave empty/null to always show the coloured placeholder. */
  src: string | null;
  alt: string;
  /** Rotation in degrees. */
  rotate?: number;
  aspect?: string;
  grayscale?: boolean;
  halftone?: boolean;
  tape?: [("white" | "pink" | "yellow")?, ("white" | "pink" | "yellow")?];
  /** Shown when the image file is missing. */
  fallbackLabel?: string;
  fallbackClassName?: string;
  objectPosition?: string;
  sizes?: string;
  priority?: boolean;
  /** Serve directly from /public (use for sticker PNGs you iterate on locally). */
  unoptimized?: boolean;
  className?: string;
};

/** A photo "taped" to the page: ink border, hard shadow, tape on two corners. */
export function TapedPhoto({
  src,
  alt,
  rotate = -2,
  aspect = "aspect-[4/5]",
  grayscale = false,
  halftone = false,
  tape = ["white", "white"],
  fallbackLabel = "Photo goes here",
  fallbackClassName = "bg-pink text-black",
  objectPosition = "center",
  sizes = "(max-width: 768px) 90vw, 480px",
  priority = false,
  unoptimized = false,
  className = "",
}: TapedPhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group relative ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <Tape color={tape[0] ?? "white"} className="-top-3 -left-5" rotate={-38} />
      <Tape color={tape[1] ?? "white"} className="-top-3 -right-5" rotate={38} />

      <div className="print-shadow border-[3px] border-ink bg-offwhite p-2 md:p-3">
        <div className={`relative overflow-hidden ${aspect} bg-void/10`}>
          {failed || !src ? (
            <div
              className={`flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center ${fallbackClassName}`}
            >
              <span className="zine-display text-5xl md:text-6xl">{alt.slice(0, 2)}</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                {fallbackLabel}
              </span>
            </div>
          ) : (
            <>
              <Image
                src={src}
                alt={alt}
                fill
                sizes={sizes}
                priority={priority}
                unoptimized={unoptimized}
                onError={() => setFailed(true)}
                className={`object-cover transition-[filter] duration-500 ${
                  grayscale
                    ? "grayscale contrast-125 group-hover:grayscale-0 group-hover/block:grayscale-0"
                    : ""
                }`}
                style={{ objectPosition }}
              />
              {halftone && (
                <div
                  aria-hidden
                  className="halftone pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0 group-hover/block:opacity-0"
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
