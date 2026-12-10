"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, FolderOpen, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { portfolioFolders } from "@/lib/content";
import type { PortfolioFolder } from "@/lib/content";

function FolderCard({
  folder,
  index,
  onOpen,
}: {
  folder: PortfolioFolder;
  index: number;
  onOpen: (folder: PortfolioFolder) => void;
}) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const cardTransforms = [
    {
      rest: { x: -16, y: 12, rotate: -6, scale: 0.94 },
      hover: { x: -56, y: -62, rotate: -14, scale: 1 },
    },
    {
      rest: { x: 0, y: 4, rotate: 0, scale: 0.97 },
      hover: { x: 0, y: -78, rotate: 0, scale: 1.03 },
    },
    {
      rest: { x: 16, y: 12, rotate: 6, scale: 0.94 },
      hover: { x: 56, y: -60, rotate: 14, scale: 1 },
    },
  ];

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="flex flex-col"
    >
      <button
        type="button"
        onClick={() => onOpen(folder)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Buka folder portofolio ${folder.category}`}
        className="perspective-folder group relative mx-auto flex h-[310px] w-full max-w-[360px] flex-col justify-end pt-20 text-left focus-visible:outline-none"
      >
        {/* Back Folder Plate + Tab */}
        <div className="relative h-[205px] w-full">
          <div className="absolute -top-6 left-0 h-8 w-36 rounded-t-2xl border border-b-0 border-[#0d0e12]/10 bg-gradient-to-b from-[#e4e9f5] to-[#dce4f4] shadow-sm" />
          <div className="absolute inset-0 rounded-3xl rounded-tl-none border border-[#0d0e12]/10 bg-gradient-to-b from-[#e4e9f5] to-[#cfd9ee] shadow-[0_22px_50px_rgba(13,14,18,0.08)]" />

          {/* 3 Stacked Project Preview Cards */}
          <div className="pointer-events-none absolute inset-x-0 top-3 z-10 flex justify-center">
            {folder.projects.slice(0, 3).map((project, cardIdx) => {
              const cfg = cardTransforms[cardIdx] ?? cardTransforms[1];
              return (
                <motion.div
                  key={project.id}
                  animate={hovered && !reduceMotion ? cfg.hover : cfg.rest}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  style={{ zIndex: cardIdx === 1 ? 30 : 20 }}
                  className="absolute h-[124px] w-[158px] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_14px_30px_rgba(13,14,18,0.16)]"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="160px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d0e12]/80 via-[#0d0e12]/35 to-transparent p-2">
                    <p className="truncate text-[10px] font-semibold text-white">
                      {project.title}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Front 3D Glassmorphism Flap */}
          <motion.div
            animate={
              hovered && !reduceMotion
                ? { rotateX: -24, y: 6 }
                : { rotateX: 0, y: 0 }
            }
            transition={{ type: "spring", stiffness: 250, damping: 24 }}
            style={{ transformOrigin: "bottom center" }}
            className="preserve-3d absolute inset-x-0 bottom-0 z-30 flex h-[142px] flex-col justify-between rounded-3xl border border-white/75 bg-white/72 p-5 shadow-[0_18px_40px_rgba(37,99,235,0.14)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eff6ff] px-3 py-1 text-[11px] font-semibold text-[#1e40af]">
                <FolderOpen size={13} />
                {folder.countLabel}
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0d0e12] text-white transition-colors group-hover:bg-[#2563eb]">
                <ArrowUpRight size={15} />
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#0d0e12]">
                {folder.category}
              </h3>
              <p className="mt-1 line-clamp-1 text-xs text-[#525563]">{folder.tagline}</p>
            </div>
          </motion.div>
        </div>
      </button>
    </motion.div>
  );
}

export function FolderPortfolio() {
  const reduceMotion = useReducedMotion();
  const [activeFolder, setActiveFolder] = useState<PortfolioFolder | null>(null);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  useEffect(() => {
    if (!activeFolder) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveFolder(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeFolder]);

  const currentCase = activeFolder?.projects[activeCaseIdx] ?? activeFolder?.projects[0];

  return (
    <section id="portofolio" className="border-t border-[#0d0e12]/8 bg-canvas py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3.5 py-1 text-xs font-semibold text-[#1e40af]">
              <Sparkles size={13} />
              Portofolio Interaktif
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,4.2rem)] font-bold uppercase leading-[0.98] tracking-[-0.04em] text-[#0d0e12]">
              BUKA FOLDER KARYA <span className="text-[#2563eb]">LUMORA.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#525563]">
            Arahkan kursor pada folder untuk melihat pratinjau proyek, lalu klik untuk membuka
            studi kasus lengkapnya.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {portfolioFolders.map((folder, index) => (
            <FolderCard
              key={folder.id}
              folder={folder}
              index={index}
              onOpen={(selected) => {
                setActiveFolder(selected);
                setActiveCaseIdx(0);
              }}
            />
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeFolder && currentCase && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveFolder(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0d0e12]/70 p-4 backdrop-blur-md md:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#0d0e12]/10 bg-white shadow-[0_32px_90px_rgba(13,14,18,0.32)]"
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0d0e12]/8 px-6 py-4 md:px-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#1e40af]">
                    {activeFolder.category}
                  </span>
                  <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih studi kasus">
                    {activeFolder.projects.map((proj, idx) => {
                      const selected = idx === activeCaseIdx;
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveCaseIdx(idx)}
                          className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                            selected
                              ? "bg-[#0d0e12] text-white"
                              : "bg-[#f8f7f4] text-[#525563] hover:text-[#0d0e12]"
                          }`}
                        >
                          0{idx + 1}. {proj.title.split(" ")[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveFolder(null)}
                  aria-label="Tutup modal studi kasus"
                  className="grid h-9 w-9 place-items-center rounded-full border border-[#0d0e12]/12 text-[#0d0e12] transition-colors hover:bg-[#0d0e12] hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="grid md:grid-cols-[1.05fr_0.95fr]">
                <div className="relative min-h-[280px] border-b border-[#0d0e12]/8 bg-[#f1f3f8] md:min-h-[440px] md:border-b-0 md:border-r">
                  <Image
                    src={currentCase.image}
                    alt={currentCase.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 46vw"
                    className="object-contain p-4"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 md:p-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563eb]">
                      {currentCase.client} · {currentCase.year}
                    </p>
                    <h3
                      id="case-study-title"
                      className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#0d0e12]"
                    >
                      {currentCase.title}
                    </h3>

                    <div className="mt-5 space-y-4">
                      <div className="rounded-2xl bg-[#f8f7f4] p-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#525563]">
                          Masalah Klien
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#0d0e12]/85">
                          {currentCase.problem}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[#2563eb]/20 bg-[#eff6ff]/70 p-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1e40af]">
                          Solusi Lumora
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#0d0e12]/85">
                          {currentCase.solution}
                        </p>
                      </div>

                      <p className="text-xs font-semibold text-emerald-700">
                        ✦ Dampak: {currentCase.result}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {currentCase.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#0d0e12]/10 bg-white px-3 py-1 text-[11px] font-semibold text-[#0d0e12]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3 border-t border-[#0d0e12]/8 pt-5">
                    <a
                      href={currentCase.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1e40af] to-[#2563eb] px-5 py-3 text-xs font-semibold text-white transition-opacity hover:opacity-95"
                    >
                      Live Preview
                      <ArrowUpRight size={15} />
                    </a>
                    <a
                      href="#kontak"
                      onClick={() => setActiveFolder(null)}
                      className="inline-flex items-center justify-center rounded-full border border-[#0d0e12]/15 px-5 py-3 text-xs font-semibold text-[#0d0e12] transition-colors hover:border-[#0d0e12]"
                    >
                      Buat Serupa
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
