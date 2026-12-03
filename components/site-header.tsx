"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, site } from "@/lib/content";
import { LumoraLogo } from "./lumora-logo";

export function SiteHeader() {
  const reduceMotion = useReducedMotion();
  const [activeHref, setActiveHref] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ids = navItems.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0, 0.2, 0.45],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <div className="mx-auto flex h-[60px] max-w-[920px] items-center justify-between gap-4 rounded-full border border-[#0d0e12]/10 bg-white/75 px-3 shadow-[0_12px_36px_rgba(13,14,18,0.08)] backdrop-blur-md">
        <a
          href="#home"
          onClick={() => setActiveHref("#home")}
          className="pl-1"
          aria-label="Lumora, beranda"
        >
          <LumoraLogo theme="light" size="sm" />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  isActive ? "text-white" : "text-[#0d0e12]/70 hover:text-[#0d0e12]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#1e40af] to-[#2563eb] shadow-[0_6px_20px_rgba(37,99,235,0.45)]"
                  >
                    <motion.span
                      layoutId="nav-sparkle"
                      animate={reduceMotion ? undefined : { y: [0, -2, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      aria-hidden="true"
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[11px] leading-none text-[#2563eb] drop-shadow-[0_2px_6px_rgba(37,99,235,0.6)]"
                    >
                      ✦
                    </motion.span>
                  </motion.span>
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#kontak"
            onClick={() => setActiveHref("#kontak")}
            className="hidden items-center gap-1.5 rounded-full bg-[#0d0e12] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563eb] md:inline-flex"
          >
            Mulai Proyek
            <ArrowUpRight size={14} strokeWidth={2.2} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            className="grid h-9 w-9 place-items-center rounded-full border border-[#0d0e12]/12 bg-white text-[#0d0e12] md:hidden"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2.5 max-w-[920px] rounded-3xl border border-[#0d0e12]/10 bg-white/95 p-5 shadow-[0_20px_50px_rgba(13,14,18,0.12)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col">
              {navItems.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href);
                      setMenuOpen(false);
                    }}
                    className={`flex items-center justify-between border-b border-[#0d0e12]/8 py-3.5 text-sm font-semibold ${
                      isActive ? "text-[#2563eb]" : "text-[#0d0e12]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="text-xs text-[#2563eb]">✦</span>}
                  </a>
                );
              })}
              <a
                href="#kontak"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white"
              >
                Mulai Proyek
                <ArrowUpRight size={15} />
              </a>
              <p className="mt-3 text-center text-[11px] text-[#525563]">{site.tagline}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
