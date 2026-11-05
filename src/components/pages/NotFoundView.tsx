"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { SadFace, Star } from "@/components/zine/Doodles";
import { TornEdge } from "@/components/zine/TornEdge";

type NotFoundViewProps = {
  variant?: "global" | "system";
};

export function NotFoundView({ variant = "global" }: NotFoundViewProps) {
  const isSystem = variant === "system";

  return (
    <div className="relative flex min-h-screen flex-col bg-acid text-black">
      <div className="page-padding relative flex flex-1 flex-col justify-center pt-32 pb-24">
        <FadeIn>
          <p className="tape-label mb-4 -rotate-2">
            {isSystem ? "Project not found" : "Wrong turn"} · Error 404
          </p>
        </FadeIn>

        <div className="relative">
          <FadeIn delay={0.1}>
            <h1 className="zine-mega text-[clamp(10rem,38vw,34rem)]">404</h1>
          </FadeIn>
          <SadFace className="absolute top-2 right-2 h-24 w-24 rotate-12 text-ink md:top-6 md:right-[8%] md:h-44 md:w-44" delay={0.6} />
          <Star className="absolute bottom-4 left-[45%] h-14 w-14 text-hot md:h-20 md:w-20" delay={1} />
        </div>

        <FadeIn delay={0.25}>
          <h2 className="zine-display mt-6 text-[clamp(2rem,5vw,4rem)]">
            {isSystem ? "That project doesn't exist (yet)" : "Nothing to see here"}
          </h2>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="mt-5 max-w-xl text-base leading-relaxed font-medium md:text-lg">
            {isSystem
              ? "I couldn't find a project with that number. It might have been renamed, moved, or maybe it's still just an idea in my notebook."
              : "This page doesn't exist — it may have been moved, renamed, or I never built it. Let's get you back on track."}
          </p>
        </FadeIn>

        <FadeIn delay={0.4} className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-full border-[3px] border-ink bg-void px-7 py-4 font-mono text-xs font-medium tracking-[0.14em] text-acid uppercase transition-colors hover:bg-hot hover:text-white"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            Back home
          </Link>
          <Link
            href={isSystem ? "/#work" : "/archive"}
            className="rounded-full border-[3px] border-ink px-6 py-3.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors hover:bg-void hover:text-acid"
          >
            {isSystem ? "See my work" : "Browse all projects"}
          </Link>
          <Link
            href="/#contact"
            className="rounded-full border-[3px] border-ink px-6 py-3.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors hover:bg-void hover:text-acid"
          >
            Say hi
          </Link>
        </FadeIn>
      </div>

      <div className="relative bg-void py-6 text-white">
        <TornEdge position="top" className="text-void" seed={29} />
        <p className="page-padding font-mono text-[11px] tracking-[0.14em] uppercase">
          {isSystem ? "Try projects 001 to 011" : "Error 404 · page not found"}
        </p>
      </div>
    </div>
  );
}
