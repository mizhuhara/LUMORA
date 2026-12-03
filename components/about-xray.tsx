"use client";

import { motion, useReducedMotion } from "motion/react";
import { ScanEye, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { site, studioStats } from "@/lib/content";

export function AboutXRay() {
  const reduceMotion = useReducedMotion();
  const [cursor, setCursor] = useState({ x: 220, y: 220, active: false });
  const [pinnedXRay, setPinnedXRay] = useState(false);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCursor({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const clipPathValue = pinnedXRay
    ? "circle(120% at 50% 50%)"
    : cursor.active
      ? `circle(118px at ${cursor.x}px ${cursor.y}px)`
      : "circle(0px at 50% 50%)";

  return (
    <section id="tentang" className="border-t border-[#0d0e12]/8 bg-white py-24 md:py-32">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Left: Interactive X-Ray / Reveal Photo Card */}
        <div>
          <div
            onPointerMove={handlePointerMove}
            onPointerEnter={() => setCursor((prev) => ({ ...prev, active: true }))}
            onPointerLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
            className="group relative aspect-[4/4.6] w-full overflow-hidden rounded-[32px] border border-[#0d0e12]/10 bg-[#0d0e12] shadow-[0_24px_60px_rgba(13,14,18,0.12)] select-none"
            style={{ cursor: "crosshair" }}
          >
            {/* Bottom Layer: Clean Grayscale Editorial Studio Photo */}
            <Image
              src="/images/karyalokal-clay.jpg"
              alt="Lumora Creative Studio Craftsmanship"
              fill
              sizes="(max-width: 1024px) 92vw, 44vw"
              className="object-cover grayscale contrast-110"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0e12]/70 via-transparent to-transparent" />

            {/* Top Layer: Electric-Blue Duotone + Blueprint Wireframe Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-[clip-path] duration-150 ease-out"
              style={{ clipPath: clipPathValue }}
            >
              <Image
                src="/images/karyalokal-clay.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover brightness-95 contrast-125"
                style={{ filter: "grayscale(100%) sepia(100%) hue-rotate(192deg) saturate(420%)" }}
              />
              <div className="absolute inset-0 bg-[#1e40af]/45 mix-blend-multiply" />

              {/* Blueprint Technical Grid + Wireframe Marks */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 400 460"
                fill="none"
                preserveAspectRatio="none"
              >
                <defs>
                  <pattern id="xray-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path
                      d="M 28 0 L 0 0 0 28"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="400" height="460" fill="url(#xray-grid)" />
                <circle
                  cx="200"
                  cy="245"
                  r="112"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                />
                <rect
                  x="56"
                  y="74"
                  width="288"
                  height="312"
                  rx="18"
                  stroke="rgba(147,197,253,0.7)"
                  strokeWidth="1.2"
                />
                <path
                  d="M200 40V420M32 245H368"
                  stroke="rgba(147,197,253,0.45)"
                  strokeWidth="1"
                />
                <text
                  x="68"
                  y="96"
                  fill="#ffffff"
                  fontSize="10"
                  fontFamily="monospace"
                  letterSpacing="2"
                >
                  LUMORA // WIREFRAME_BLUEPRINT
                </text>
                <text
                  x="68"
                  y="374"
                  fill="#93c5fd"
                  fontSize="10"
                  fontFamily="monospace"
                  letterSpacing="1.5"
                >
                  GRID: 8PX · FPS: 60 · SEO: 99
                </text>
              </svg>
            </div>

            {/* Cursor Reticle Ring */}
            {cursor.active && !pinnedXRay && !reduceMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[236px] w-[236px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#60a5fa]/90 shadow-[0_0_32px_rgba(37,99,235,0.55)]"
                style={{ left: cursor.x, top: cursor.y }}
              />
            )}

            {/* Floating X-Ray Hint & Mobile Toggle */}
            <div className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0d0e12]/75 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                <ScanEye size={14} className="text-[#60a5fa]" />
                Arahkan kursor · X-Ray Blueprint
              </span>
              <button
                type="button"
                onClick={() => setPinnedXRay((prev) => !prev)}
                aria-pressed={pinnedXRay}
                className="rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0d0e12] transition-colors hover:bg-[#2563eb] hover:text-white"
              >
                {pinnedXRay ? "Normal" : "X-Ray"}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Studio Story & Key Pillars */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3.5 py-1 text-xs font-semibold text-[#1e40af]">
            <Sparkles size={13} />
            Tentang Lumora
          </span>

          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold uppercase leading-[1] tracking-[-0.04em] text-[#0d0e12]">
            DI BALIK VISUAL YANG BERSIH, ADA{" "}
            <span className="text-[#2563eb]">REKAYASA YANG PRESISI.</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#525563]">
            <strong>{site.name}</strong> ({site.handle}) adalah studio kreatif &amp; web
            development independen yang memadukan arah desain editorial dengan standar engineering
            modern. Kami tidak sekadar membuat halaman yang enak dilihat—kami membangun fondasi
            digital yang cepat, terukur, dan langsung mendukung pertumbuhan bisnis.
          </p>

          <p className="mt-3 text-sm font-semibold text-[#1e40af]">{site.tagline}</p>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {studioStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#0d0e12]/8 bg-[#f8f7f4] p-5 transition-colors hover:border-[#2563eb]/35"
              >
                <p className="font-display text-2xl font-bold tracking-[-0.03em] text-[#0d0e12]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-[#2563eb]">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525563]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
