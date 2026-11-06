"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Topography from "@/components/effects/Topography";
import { systemImageSrc } from "@/components/ui/SystemImagePreview";
import { getSystemPath, type SystemDetail } from "@/data/systems";
import { useIsMobile } from "@/hooks/useMediaQuery";

type Props = {
  systems: SystemDetail[];
};

function stackPreview(system: SystemDetail) {
  return [...system.technologies.frontend, ...system.technologies.backend].slice(0, 3);
}

/**
 * Vertical scroll → horizontal gallery (sticky pin).
 * Cards match Archive project-card design.
 */
export function WorkGallery({ systems }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  // Native swipe on phones — skip sticky scroll-jack for battery / scroll feel
  const swipeGallery = !!reduce || mobile;
  // Match Archive card widths: ~22rem mobile / 26rem desktop
  const [metrics, setMetrics] = useState({ width: 416, gap: 24 });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setMetrics({ width: Math.min(w * 0.78, 352), gap: 20 });
        return;
      }
      setMetrics({ width: 416, gap: 28 }); // 26rem
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const totalDistance = Math.max(0, (systems.length - 1) * (metrics.width + metrics.gap));
  const x = useTransform(scrollYProgress, [0, 1], [0, -totalDistance]);

  if (swipeGallery) {
    return (
      <div ref={containerRef} className="work-gallery-field relative overflow-hidden bg-black">
        <GalleryFieldBg />
        <div
          className="relative z-[1] flex gap-5 overflow-x-auto px-5 py-10 md:gap-6 md:px-10"
          data-lenis-prevent
        >
          {systems.map((system, i) => (
            <GalleryCard
              key={system.id}
              system={system}
              index={i}
              total={systems.length}
              width={metrics.width}
              className="shrink-0"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative bg-black"
      style={{ height: `${Math.max(220, systems.length * 85)}vh` }}
    >
      <div className="work-gallery-field sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <GalleryFieldBg />

        <div className="relative z-[1] overflow-visible" style={{ width: metrics.width }}>
          <motion.div className="flex will-change-transform" style={{ x, gap: metrics.gap }}>
            {systems.map((system, i) => (
              <GalleryCard
                key={system.id}
                system={system}
                index={i}
                total={systems.length}
                width={metrics.width}
              />
            ))}
          </motion.div>
        </div>

        <p className="pointer-events-none absolute bottom-8 left-1/2 z-[1] -translate-x-1/2 font-mono text-[10px] tracking-[0.2em] text-[#cfff00]/80 uppercase md:bottom-10 md:text-[11px]">
          Scroll to move →
        </p>
      </div>
    </div>
  );
}

function GalleryFieldBg() {
  const mobile = useIsMobile();

  return (
    <div className="pointer-events-none absolute inset-0 z-0 bg-[#03050a]" aria-hidden>
      {mobile ? (
        <div className="absolute inset-0 overflow-hidden opacity-55">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/organic-topographic-contours.svg"
            alt=""
            className="h-full w-full scale-125 object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,transparent_20%,rgba(3,5,10,0.75)_100%)]" />
        </div>
      ) : (
        <Topography
          color="#cfff00"
          lineCount={14}
          lineWidth={1.15}
          majorLines
          elevation={0.95}
          foreground={0.22}
          scale={1.05}
          detail={0.2}
          tilt={32}
          speed={0.16}
          direction="forward"
          morph={0.12}
          glow={0}
          depthOfField={0.15}
          fog={0.4}
          brightness={0.95}
          opacity={1}
          mouseInteraction={false}
          clickEffect="none"
          parallax={0}
          trail={0}
          markers="none"
          glitch={0}
          intro={false}
          dpr={1}
          className="absolute inset-0 h-full w-full"
        />
      )}
    </div>
  );
}

function GalleryCard({
  system,
  index,
  total,
  width,
  className = "",
}: {
  system: SystemDetail;
  index: number;
  total: number;
  width: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <Link
      href={getSystemPath(system.id)}
      className={`group/card relative flex shrink-0 flex-col overflow-hidden border-[3px] border-white/15 bg-black/55 backdrop-blur-[2px] transition-[border-color,transform] duration-300 hover:border-[#cfff00]/70 ${className}`}
      style={{ width }}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b-[3px] border-white/10 bg-void">
        {failed ? (
          <div className="flex h-full items-center justify-center bg-[#cfff00]/90 text-black">
            <span className="zine-display text-5xl">{system.id}</span>
          </div>
        ) : (
          <Image
            src={systemImageSrc(system.id)}
            alt=""
            fill
            sizes="(max-width: 768px) 78vw, 26rem"
            loading="lazy"
            onError={() => setFailed(true)}
            className="object-cover object-top transition-transform duration-700 group-hover/card:scale-[1.04]"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 border border-white/25 bg-black/60 px-2 py-1 font-mono text-[10px] tracking-[0.16em] text-white/80 uppercase backdrop-blur-sm">
          {system.id} · {system.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex flex-wrap gap-2">
          {system.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] tracking-[0.14em] text-[#cfff00] uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="zine-display mt-3 text-[clamp(1.75rem,4vw,2.5rem)] leading-[0.92] text-white">
          {system.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/55">
          {system.description}
        </p>
        <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-white/35 uppercase">
          {stackPreview(system).join(" · ")}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[11px] tracking-[0.16em] text-[#cfff00] uppercase transition-transform group-hover/card:translate-x-1">
          Open <span aria-hidden>↗</span>
        </span>
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute right-3 bottom-3 font-mono text-[9px] tracking-[0.2em] text-white/20"
      >
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </Link>
  );
}
