"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { usePageReady } from "@/components/layout/page-ready";
import { siteConfig } from "@/data/site";
import { HERO_EASE, heroMotion } from "@/lib/hero-motion";
import { scrollToId, setScrollLocked } from "@/lib/scroll";

const SECTION_IDS = ["hero", "log", "work", "archive", "timeline", "skills", "about", "contact"];

const NAV_ITEMS = siteConfig.nav.filter((item) => item.href !== "#contact");

const MENU_COLORS = ["bg-acid", "bg-hot text-white", "bg-cobalt text-white", "bg-pink", "bg-acid"];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const pageReady = usePageReady();
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const isHomePage = pathname === "/";

  useEffect(() => {
    if (!isHomePage) return;

    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [isHomePage]);

  useEffect(() => {
    if (!isHomePage) return;

    const hash = window.location.hash.slice(1);
    if (!hash) return;

    const timer = window.setTimeout(() => {
      scrollToId(hash);
    }, 50);

    return () => window.clearTimeout(timer);
  }, [isHomePage, pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    setScrollLocked(menuOpen);
    return () => {
      document.body.style.overflow = "";
      setScrollLocked(false);
    };
  }, [menuOpen]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.matchMedia("(min-width: 768px)").matches) setMenuOpen(false);
    };
    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);

    if (isHomePage) {
      const id = href.replace("#", "");
      scrollToId(id);
      return;
    }

    router.push(`/${href}`);
  };

  const overDarkHero = isHomePage && activeSection === "hero";

  return (
    <>
      <header
        className={`pointer-events-none fixed top-0 right-0 left-0 z-50 px-3 pt-3 md:px-8 md:pt-5 ${
          overDarkHero ? "md:pt-7" : ""
        }`}
      >
        <motion.div
          className={`pointer-events-auto mx-auto transition-[max-width,background-color,border-color,border-radius,backdrop-filter,padding,box-shadow] duration-300 ${
            overDarkHero
              ? "grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-6 rounded-none border-0 bg-transparent px-1 py-1 md:gap-10 md:px-2"
              : "flex max-w-6xl items-center justify-between gap-3 rounded-full border-[3px] border-ink bg-offwhite/75 px-3 py-2 backdrop-blur-md md:px-4"
          }`}
          initial={overDarkHero ? { opacity: 0, y: -12 } : false}
          animate={
            overDarkHero
              ? pageReady
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: -12 }
              : { opacity: 1, y: 0 }
          }
          transition={{
            duration: 0.7,
            delay: pageReady && overDarkHero ? heroMotion.chromeDelayS * 0.35 : 0,
            ease: HERO_EASE,
          }}
        >
          <Link
            href="/"
            onClick={(event) => {
              if (isHomePage) {
                event.preventDefault();
                handleNavClick("#hero");
              }
            }}
            className={`group flex items-center gap-2.5 justify-self-start transition-transform ${
              overDarkHero
                ? "px-1 py-1 text-white hover:opacity-90"
                : "rounded-full bg-ink px-4 py-1.5 font-display text-lg leading-none tracking-wide text-acid uppercase hover:-rotate-3 hover:scale-105"
            }`}
            aria-label={`${siteConfig.name} — home`}
          >
            {overDarkHero ? (
              <>
                <span className="font-display text-[1.35rem] leading-none tracking-[0.04em] uppercase md:text-[1.5rem]">
                  {siteConfig.initials}
                </span>
                <span
                  className="hidden h-3.5 w-px bg-white/25 sm:block"
                  aria-hidden
                />
                <span className="hidden font-mono text-[10px] tracking-[0.22em] text-white/55 uppercase sm:inline">
                  {siteConfig.name}
                </span>
              </>
            ) : (
              <>
                {siteConfig.initials}
                <span aria-hidden className="text-sm">
                  ✳
                </span>
              </>
            )}
          </Link>

          <nav
            className={`hidden items-center md:flex ${
              overDarkHero ? "justify-self-center gap-0.5" : "gap-1"
            }`}
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = isHomePage && activeSection === sectionId;

              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={`relative cursor-pointer font-mono uppercase transition-colors duration-200 ${
                    overDarkHero
                      ? `px-3.5 py-2 text-[11px] tracking-[0.18em] ${
                          isActive
                            ? "text-white"
                            : "text-white/55 hover:text-white/90"
                        }`
                      : `rounded-full border-2 px-3.5 py-1.5 text-xs tracking-[0.12em] ${
                          isActive
                            ? "border-ink bg-ink text-acid"
                            : "border-transparent text-ink hover:border-ink hover:bg-acid"
                        }`
                  }`}
                >
                  {item.label}
                  {overDarkHero && (
                    <span
                      aria-hidden
                      className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-[#cfff00] transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-2 justify-self-end">
            <button
              type="button"
              onClick={() => handleNavClick("#contact")}
              className={`hidden cursor-pointer font-mono text-xs tracking-[0.14em] uppercase transition-all sm:inline-flex sm:items-center sm:gap-2 ${
                overDarkHero
                  ? "rounded-full border border-[#cfff00]/55 bg-[#cfff00] px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-black hover:bg-white hover:border-white"
                  : "rounded-full border-2 border-ink bg-acid px-4 py-1.5 hover:-rotate-2 hover:bg-hot hover:text-white"
              }`}
            >
              Let&apos;s talk
              <span aria-hidden className={overDarkHero ? "text-black/70" : ""}>
                ↗
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full md:hidden ${
                overDarkHero
                  ? "border border-white/30 bg-white/5 backdrop-blur-sm"
                  : "border-2 border-ink bg-acid"
              }`}
            >
              <span className="flex w-4 flex-col gap-1">
                <span
                  className={`block h-[2px] w-full transition-transform duration-300 ${
                    overDarkHero ? "bg-white" : "bg-ink"
                  } ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`}
                />
                <span
                  className={`block h-[2px] w-full transition-opacity duration-300 ${
                    overDarkHero ? "bg-white" : "bg-ink"
                  } ${menuOpen ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  className={`block h-[2px] w-full transition-transform duration-300 ${
                    overDarkHero ? "bg-white" : "bg-ink"
                  } ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-24 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-1 flex-col" aria-label="Mobile">
              {siteConfig.nav.map((item, i) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={`flex flex-1 items-center justify-between border-t-[3px] border-ink px-6 text-left ${
                    MENU_COLORS[i % MENU_COLORS.length]
                  }`}
                >
                  <span className="zine-display text-5xl">{item.label}</span>
                  <span className="font-mono text-xs tracking-[0.14em]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
