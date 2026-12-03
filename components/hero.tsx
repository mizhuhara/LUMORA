"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, ArrowUpRight, CheckCircle2, Sparkles, TrendingUp, Zap } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { site } from "@/lib/content";
import { Magnetic } from "./magnetic";
import { TopoPattern } from "./topo-pattern";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [0, -165]);
  const bottomCardY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const auraScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[96vh] items-center overflow-hidden bg-canvas pb-24 pt-32 md:pb-28 md:pt-36"
    >
      <TopoPattern theme="light" />

      {/* Centerpiece Electric Royal Blue Radial Aura */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { scale: auraScale }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full md:h-[620px] md:w-[620px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(37,99,235,0.42) 0%, rgba(30,64,175,0.22) 38%, rgba(37,99,235,0.06) 64%, rgba(248,247,244,0) 78%)",
            filter: "blur(24px)",
          }}
        />
      </motion.div>

      {/* Parallax Floating Mockup Card 1 — Left Conversion Card */}
      <motion.div
        style={reduceMotion ? undefined : { y: leftCardY }}
        initial={reduceMotion ? false : { opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
        className="pointer-events-none absolute left-[4%] top-[24%] z-10 hidden w-[216px] -rotate-3 rounded-2xl border border-[#0d0e12]/10 bg-white/85 p-4 shadow-[0_20px_50px_rgba(13,14,18,0.08)] backdrop-blur-md xl:block"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#eff6ff] text-[#2563eb]">
            <TrendingUp size={15} />
          </span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            +68% Leads
          </span>
        </div>
        <p className="mt-3 font-display text-xs font-bold tracking-tight text-[#0d0e12]">
          Conversion Funnel
        </p>
        <div className="mt-2.5 flex items-end gap-1.5">
          {[36, 52, 46, 68, 84, 96].map((h, i) => (
            <span
              key={h}
              style={{ height: `${Math.round(h * 0.42)}px` }}
              className={`flex-1 rounded-sm ${i >= 4 ? "bg-[#2563eb]" : "bg-[#0d0e12]/12"}`}
            />
          ))}
        </div>
      </motion.div>

      {/* Parallax Floating Mockup Card 2 — Right Live UI Preview */}
      <motion.div
        style={reduceMotion ? undefined : { y: rightCardY }}
        initial={reduceMotion ? false : { opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
        className="pointer-events-none absolute right-[4%] top-[20%] z-10 hidden w-[236px] rotate-3 overflow-hidden rounded-2xl border border-[#0d0e12]/10 bg-white/90 shadow-[0_22px_54px_rgba(13,14,18,0.1)] backdrop-blur-md xl:block"
      >
        <div className="flex items-center justify-between border-b border-[#0d0e12]/8 px-3 py-2">
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#0d0e12]/20" />
            <span className="h-2 w-2 rounded-full bg-[#0d0e12]/20" />
            <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
          </div>
          <span className="text-[10px] font-medium text-[#525563]">lumora.preview</span>
        </div>
        <div className="relative h-[126px] w-full bg-[#f1f3f8]">
          <Image
            src="/images/ithub-home.png"
            alt="Pratinjau antarmuka website Lumora"
            fill
            sizes="236px"
            className="object-cover object-top"
          />
        </div>
      </motion.div>

      {/* Parallax Floating Mockup Card 3 — Bottom Right Performance Pill */}
      <motion.div
        style={reduceMotion ? undefined : { y: bottomCardY }}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
        className="pointer-events-none absolute bottom-[14%] right-[7%] z-10 hidden w-[224px] -rotate-2 rounded-2xl border border-[#0d0e12]/10 bg-[#0d0e12] p-4 text-white shadow-[0_20px_50px_rgba(13,14,18,0.22)] lg:block"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/90">
            <Zap size={13} className="text-[#3b82f6]" />
            Core Web Vitals
          </span>
          <span className="font-display text-sm font-bold text-[#60a5fa]">99 / 100</span>
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-white/65">
          <CheckCircle2 size={13} className="text-emerald-400" />
          Mobile-first &amp; SEO ready
        </div>
      </motion.div>

      {/* Main Center Content */}
      <div className="shell relative z-20 text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#0d0e12]/12 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#0d0e12] shadow-sm backdrop-blur-md"
        >
          <Sparkles size={13} className="text-[#2563eb]" />
          <span>{site.handle}</span>
          <span className="text-[#0d0e12]/25">·</span>
          <span className="text-[#2563eb]">{site.status}</span>
        </motion.div>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] as const }}
          className="mx-auto mt-7 max-w-5xl font-display text-[clamp(2.85rem,7.5vw,6.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-[#0d0e12]"
        >
          IDEAS MADE DIGITAL.
          <span className="mt-1 block">
            BUILT WITH{" "}
            <span className="bg-gradient-to-r from-[#1e40af] via-[#2563eb] to-[#1e40af] bg-clip-text text-transparent">
              CREATIVITY.
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#525563] md:text-lg"
        >
          Studio kreatif &amp; web development yang mengubah bisnis lokal hingga brand modern
          menjadi pengalaman digital cepat, berkarakter, dan siap menghasilkan konversi.
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Magnetic>
            <a
              href="#kontak"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1e40af] to-[#2563eb] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(37,99,235,0.38)] transition-all hover:shadow-[0_18px_42px_rgba(37,99,235,0.52)]"
            >
              Mulai Proyek
              <ArrowUpRight
                size={17}
                strokeWidth={2.2}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Magnetic>

          <a
            href="#portofolio"
            className="inline-flex items-center gap-2 rounded-full border border-[#0d0e12]/20 bg-white/75 px-7 py-4 text-sm font-semibold text-[#0d0e12] backdrop-blur-md transition-colors hover:border-[#0d0e12] hover:bg-white"
          >
            Lihat Portofolio
            <ArrowDownRight size={17} strokeWidth={2} />
          </a>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mx-auto mt-14 flex max-w-xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#525563]"
        >
          <span>✦ Landing Page Konversi</span>
          <span>✦ Company Profile</span>
          <span>✦ Custom Web App</span>
        </motion.div>
      </div>
    </section>
  );
}
