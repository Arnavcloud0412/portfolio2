"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Squiggle } from "@/components/zine/Doodles";
import { archiveSystems, getSystemPath, type SystemDetail } from "@/data/systems";

function stackPreview(system: SystemDetail) {
  return [...system.technologies.frontend, ...system.technologies.backend].slice(0, 3);
}

function ArchiveCard({ system, index }: { system: SystemDetail; index: number }) {
  const [failed, setFailed] = useState(false);

  return (
    <Link
      href={getSystemPath(system.id)}
      className="group/card relative flex w-[min(78vw,22rem)] shrink-0 snap-center flex-col overflow-hidden border-[3px] border-white/15 bg-black/55 backdrop-blur-[2px] transition-[border-color,transform] duration-300 hover:border-[#cfff00]/70 md:w-[26rem]"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b-[3px] border-white/10 bg-void">
        {failed ? (
          <div className="flex h-full items-center justify-center bg-[#cfff00]/90 text-black">
            <span className="zine-display text-5xl">{system.id}</span>
          </div>
        ) : (
          <Image
            src={`/project-images/${system.id}.webp`}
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
        {String(index + 1).padStart(2, "0")} / {String(archiveSystems.length).padStart(2, "0")}
      </span>
    </Link>
  );
}

export function ArchiveSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const atStart = el.scrollLeft <= 0;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      if ((event.deltaY < 0 && atStart) || (event.deltaY > 0 && atEnd)) return;
      event.preventDefault();
      el.scrollLeft += event.deltaY;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section
      id="archive"
      className="archive-contours relative scroll-mt-0 overflow-hidden bg-black py-16 md:py-24"
    >
      {/* Contour map field — same art language as hero stage, slowed */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="archive-contours__map archive-contours__map--a absolute inset-[-12%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/organic-topographic-contours.svg"
            alt=""
            className="h-full w-full object-cover opacity-80"
            draggable={false}
          />
        </div>
        <div className="archive-contours__map archive-contours__map--b absolute inset-[-16%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/organic-topographic-contours.svg"
            alt=""
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_40%,transparent_25%,rgba(0,0,0,0.65)_100%)]" />
      </div>

      <div className="section-block relative z-[1] pb-8 md:pb-10">
        <FadeIn>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
            <p className="tape-label -rotate-1">03 — More work</p>
            <p className="font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
              Drag / scroll sideways →
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <FadeIn delay={0.05} className="lg:col-span-8">
            <h2 className="zine-display text-[clamp(2.75rem,9vw,7rem)] leading-[0.88] text-white">
              MORE THINGS
              <br />
              <span className="inline-block bg-[#cfff00] px-2 text-black md:px-3">I&apos;VE BUILT</span>
              <Squiggle className="mt-4 block h-3 w-36 text-hot md:w-48" delay={0.45} />
            </h2>
          </FadeIn>
          <FadeIn delay={0.15} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-white/60 md:text-base">
              Beyond the flagship five — hackathon builds, prototypes, client work and weekend
              experiments. Swipe the strip.
            </p>
            <Link
              href="/archive"
              className="mt-6 inline-flex items-center gap-2 border-[2px] border-[#cfff00] px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-[#cfff00] uppercase transition-colors hover:bg-[#cfff00] hover:text-black"
            >
              Full archive →
            </Link>
          </FadeIn>
        </div>
      </div>

      <div className="relative z-[1]">
        <div
          ref={scrollerRef}
          data-lenis-prevent
          className="archive-scroller flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-10 md:gap-6 md:px-10 lg:px-16 xl:px-20"
        >
          {archiveSystems.map((system, index) => (
            <ArchiveCard key={system.id} system={system} index={index} />
          ))}
          <div className="w-2 shrink-0 snap-end md:w-6" aria-hidden />
        </div>
      </div>
    </section>
  );
}
