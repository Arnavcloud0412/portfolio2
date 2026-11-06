"use client";

import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { SystemImageInline, SystemImagePreview, useSystemImage } from "@/components/ui/SystemImagePreview";
import { getSystemPath, type SystemDetail } from "@/data/systems";

const HOVER_BG = [
  "hover:bg-hot hover:text-white",
  "hover:bg-cobalt hover:text-white",
  "hover:bg-[#cfff00] hover:text-black",
  "hover:bg-pink hover:text-black",
];

type SystemIndexRowProps = {
  system: SystemDetail;
  index?: number;
  showPreview?: boolean;
};

/** Archive list row: big title, tape labels, colour flood on hover and a floating screenshot. */
export function SystemIndexRow({ system, index = 0, showPreview = true }: SystemIndexRowProps) {
  const [hovered, setHovered] = useState(false);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const hasImage = useSystemImage(system.id);
  const previewActive = showPreview && hovered && hasImage === true;

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    setCursor({ x: event.clientX, y: event.clientY });
  };

  return (
    <article
      className="relative border-t-[3px] border-ink last:border-b-[3px]"
      onMouseEnter={(event) => {
        setHovered(true);
        handleMove(event);
      }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovered(false);
        setCursor(null);
      }}
    >
      {showPreview && (
        <SystemImagePreview
          id={system.id}
          title={system.title}
          visible={previewActive}
          cursor={cursor}
          followCursor
        />
      )}

      <Link
        href={getSystemPath(system.id)}
        className={`group grid gap-3 px-5 py-8 transition-colors duration-200 md:grid-cols-12 md:items-center md:gap-8 md:px-10 md:py-10 lg:px-16 xl:px-20 ${
          HOVER_BG[index % HOVER_BG.length]
        }`}
      >
        <span className="font-mono text-sm tracking-wider md:col-span-1">{system.id}</span>

        <h3 className="zine-display text-[clamp(2.25rem,5vw,4.25rem)] transition-transform duration-300 group-hover:translate-x-3 md:col-span-5">
          {system.title}
        </h3>

        <div className="flex flex-wrap items-center gap-2 md:col-span-4">
          {system.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block border border-current/30 bg-black/10 px-2 py-0.5 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors group-hover:border-current/40"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
          <span className="font-mono text-sm tracking-wider">{system.year}</span>
          <span
            aria-hidden
            className="zine-display text-4xl transition-transform duration-300 group-hover:translate-x-2 group-hover:-rotate-45"
          >
            →
          </span>
        </div>
      </Link>

      {showPreview && hasImage === true && (
        <div className="px-5 pb-8 md:hidden">
          <SystemImageInline id={system.id} title={system.title} />
        </div>
      )}
    </article>
  );
}
