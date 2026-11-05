"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { usePageReady } from "@/components/layout/page-ready";
import { siteConfig } from "@/data/site";
import { HERO_EASE, heroMotion } from "@/lib/hero-motion";
import { scrollToId, setScrollLocked } from "@/lib/scroll";

const SECTION_IDS = ["hero", "log", "work", "timeline", "skills", "about", "contact"];

const NAV_ITEMS = siteConfig.nav.filter((item) => item.href !== "#contact");

const MENU_BANDS = [
  { bg: "bg-[#cfff00]", text: "text-black" },
  { bg: "bg-hot", text: "text-white" },
  { bg: "bg-white", text: "text-black" },
  { bg: "bg-cobalt", text: "text-white" },
  { bg: "bg-[#cfff00]", text: "text-black" },
  { bg: "bg-pink", text: "text-black" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const pageReady = usePageReady();
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const activeLabel =
    activeSection === "hero"
      ? "Home"
      : NAV_ITEMS.find((item) => item.href === `#${activeSection}`)?.label ??
        siteConfig.nav.find((item) => item.href === `#${activeSection}`)?.label ??
        activeSection;

  return (
    <>
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-3 pt-3 md:px-6 md:pt-5 lg:px-8">
        <motion.div
          className={`site-header pointer-events-auto mx-auto flex max-w-7xl items-center gap-3 border px-2.5 py-2 transition-[background-color,border-color,box-shadow] duration-300 md:gap-5 md:px-3 md:py-2.5 ${
            scrolled || menuOpen ? "site-header--solid" : "site-header--glass"
          }`}
          initial={{ opacity: 0, y: -14 }}
          animate={pageReady || !isHomePage ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
          transition={{
            duration: 0.7,
            delay: pageReady && isHomePage ? heroMotion.chromeDelayS * 0.35 : 0,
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
            className="group flex shrink-0 items-center gap-2.5 pr-1 text-white"
            aria-label={`${siteConfig.name} — home`}
          >
            <span className="flex h-9 w-9 items-center justify-center bg-[#cfff00] font-display text-[1.05rem] leading-none tracking-[0.04em] text-black uppercase transition-transform group-hover:scale-[1.04] md:h-10 md:w-10 md:text-[1.15rem]">
              {siteConfig.initials}
            </span>
            <span className="hidden min-w-0 flex-col leading-none sm:flex">
              <span className="font-mono text-[9px] tracking-[0.2em] text-white/45 uppercase">
                Portfolio
              </span>
              <span className="mt-1 font-mono text-[11px] tracking-[0.16em] text-white uppercase">
                {siteConfig.name}
              </span>
            </span>
          </Link>

          <div className="mx-1 hidden h-7 w-px bg-white/15 md:block" aria-hidden />

          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 md:flex"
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
                  className={`relative cursor-pointer px-3.5 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-200 lg:px-4 ${
                    isActive ? "text-black" : "text-white/55 hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 bg-[#cfff00]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-[1]">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            {isHomePage ? (
              <p className="mr-1 hidden font-mono text-[9px] tracking-[0.18em] text-white/40 uppercase lg:block">
                Now · {activeLabel}
              </p>
            ) : null}

            <button
              type="button"
              onClick={() => handleNavClick("#contact")}
              className="hidden cursor-pointer items-center gap-2 border-[2px] border-[#cfff00] bg-[#cfff00] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-black uppercase transition-colors hover:border-white hover:bg-white sm:inline-flex"
            >
              Let&apos;s talk
              <span aria-hidden>↗</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative flex h-10 w-10 items-center justify-center border border-white/25 bg-white/5 md:hidden"
            >
              <span className="flex w-4 flex-col gap-1">
                <span
                  className={`block h-[2px] w-full bg-white transition-transform duration-300 ${
                    menuOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-white transition-opacity duration-300 ${
                    menuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-white transition-transform duration-300 ${
                    menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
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
            className="fixed inset-0 z-40 flex flex-col bg-black pt-[4.5rem] md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3">
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
                Index
              </p>
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#cfff00] uppercase">
                {siteConfig.location}
              </p>
            </div>
            <nav className="flex flex-1 flex-col" aria-label="Mobile">
              {siteConfig.nav.map((item, i) => {
                const band = MENU_BANDS[i % MENU_BANDS.length];
                const sectionId = item.href.replace("#", "");
                const isActive = isHomePage && activeSection === sectionId;

                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={`flex flex-1 items-center justify-between border-t-[3px] border-black px-5 text-left ${band.bg} ${band.text}`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tracking-[0.14em] opacity-60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="zine-display text-[clamp(2.5rem,12vw,3.75rem)]">
                        {item.label}
                      </span>
                    </span>
                    <span className="font-mono text-xs tracking-[0.14em]">
                      {isActive ? "●" : "→"}
                    </span>
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
