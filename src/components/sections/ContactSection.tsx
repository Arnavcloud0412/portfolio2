"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Squiggle } from "@/components/zine/Doodles";
import { ClickSpark } from "@/components/zine/ClickSpark";
import { Shuffle } from "@/components/zine/Shuffle";
import { TornEdge } from "@/components/zine/TornEdge";
import { siteConfig } from "@/data/site";

export function ContactSection() {
  return (
    <section id="contact" className="contact-field relative scroll-mt-0 overflow-x-clip text-white">
      <TornEdge position="top" className="text-[#050605]" seed={23} />

      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute inset-0 bg-[#050605]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_15%_20%,rgba(207,255,0,0.1),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_90%_85%,rgba(255,77,53,0.08),transparent_50%)]" />
        <div className="contact-field__grid absolute inset-0 opacity-[0.22]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,5,0.35)_0%,transparent_25%,rgba(5,6,5,0.55)_100%)]" />
      </div>

      <div className="page-padding relative z-[1] flex min-h-[100svh] flex-col justify-between gap-16 py-20 md:py-28">
        <div>
          <FadeIn>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
              <p className="inline-block -rotate-1 border border-[#cfff00]/35 bg-[#cfff00]/10 px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#cfff00] uppercase">
                07 — Last page
              </p>
              <p className="font-mono text-[11px] tracking-[0.16em] text-white/45 uppercase">
                {siteConfig.location} · {siteConfig.timezone}
              </p>
            </div>
          </FadeIn>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
            <FadeIn delay={0.05} className="lg:col-span-8">
              <h2 className="contact-title zine-mega text-[clamp(4.5rem,14vw,12rem)]">
                <span className="block text-white/35">
                  <Shuffle text="SAY" />
                </span>
                <span className="mt-1 block text-[#cfff00] md:mt-2">
                  <Shuffle text="HELLO" />
                </span>
              </h2>
              <Squiggle className="mt-5 block h-3 w-40 text-hot md:h-4 md:w-56" delay={0.45} />
            </FadeIn>

            <FadeIn delay={0.15} className="lg:col-span-4 lg:pb-3">
              <p className="contact-lede max-w-sm">
                Open to select engineering work, research collabs, and quiet systems that need to
                survive real people.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={0.25}>
            <div className="mt-12 flex flex-col gap-8 border-t border-white/15 pt-10 md:mt-16 md:flex-row md:items-end md:justify-between md:gap-12">
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
                  Direct line
                </p>
                <Link
                  href={`mailto:${siteConfig.email}`}
                  className="contact-email mt-3 inline-block max-w-full break-all transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {siteConfig.social.map((link) => (
                  <ClickSpark key={link.label} color="#cfff00">
                    <Link
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      {link.label} <span aria-hidden>↗</span>
                    </Link>
                  </ClickSpark>
                ))}
                <ClickSpark color="#0d0d0d">
                  <a
                    href={siteConfig.resume.href}
                    download={siteConfig.resume.filename}
                    className="inline-flex items-center gap-2 border-[2px] border-[#cfff00] bg-[#cfff00] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-black uppercase transition-colors hover:border-white hover:bg-white"
                  >
                    Resume <span aria-hidden>↓</span>
                  </a>
                </ClickSpark>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.35}>
          <footer className="relative overflow-hidden border-t border-white/15 pt-8">
            <p
              aria-hidden
              className="contact-mark pointer-events-none select-none text-[clamp(5.5rem,22vw,18rem)] leading-[0.78]"
            >
              DEKA
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-white/40 uppercase md:text-[11px]">
              <span>© 2026 {siteConfig.name}</span>
              <span className="hidden sm:inline">Made by hand, mostly at night</span>
              <span>Zine edition</span>
            </div>
          </footer>
        </FadeIn>
      </div>
    </section>
  );
}
