"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { scrollToId, setScrollLocked } from "@/lib/scroll";

const SECTION_IDS = ["hero", "log", "work", "archive", "timeline", "skills", "about", "contact"];

const NAV_ITEMS = siteConfig.nav.filter((item) => item.href !== "#contact");

const MENU_COLORS = ["bg-acid", "bg-hot text-white", "bg-cobalt text-white", "bg-pink", "bg-acid"];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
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

  return (
    <>
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-3 pt-3 md:px-8 md:pt-5">
        <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border-[3px] border-ink bg-offwhite/75 px-3 py-2 backdrop-blur-md md:px-4">
          <Link
            href="/"
            onClick={(event) => {
              if (isHomePage) {
                event.preventDefault();
                handleNavClick("#hero");
              }
            }}
            className="flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 font-display text-lg leading-none tracking-wide text-acid uppercase transition-transform hover:-rotate-3 hover:scale-105"
            aria-label={`${siteConfig.name} — home`}
          >
            {siteConfig.initials}
            <span aria-hidden className="text-sm">
              ✳
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = isHomePage && activeSection === sectionId;

              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={`cursor-pointer rounded-full border-2 px-3.5 py-1.5 font-mono text-xs tracking-[0.12em] uppercase transition-colors duration-150 ${
                    isActive
                      ? "border-ink bg-ink text-acid"
                      : "border-transparent text-ink hover:border-ink hover:bg-acid"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleNavClick("#contact")}
              className="hidden cursor-pointer rounded-full border-2 border-ink bg-acid px-4 py-1.5 font-mono text-xs tracking-[0.12em] uppercase transition-all hover:-rotate-2 hover:bg-hot hover:text-white sm:inline-block"
            >
              Let&apos;s talk ↗
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-acid md:hidden"
            >
              <span className="flex w-4 flex-col gap-1">
                <span
                  className={`block h-[2px] w-full bg-ink transition-transform duration-300 ${
                    menuOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-ink transition-opacity duration-300 ${
                    menuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-ink transition-transform duration-300 ${
                    menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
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
