"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Check, Code2, Layers, MessageSquareOff, Rocket } from "lucide-react";
import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { bentoServices, painPoints, SELECT_SERVICE_EVENT } from "@/lib/content";
import type { BentoService } from "@/lib/content";
import { TopoPattern } from "./topo-pattern";

const SERVICE_ICONS = [Rocket, Layers, Code2];

function BentoCard({
  service,
  index,
  onSelect,
}: {
  service: BentoService;
  index: number;
  onSelect: (value: string) => void;
}) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const glowBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(37, 99, 235, 0.14), transparent 72%)`;
  const Icon = SERVICE_ICONS[index] ?? Rocket;

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <motion.article
      onPointerMove={handlePointerMove}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#0d0e12]/10 bg-white p-7 shadow-[0_12px_36px_rgba(13,14,18,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563eb]/45 hover:shadow-[0_24px_56px_rgba(37,99,235,0.12)] md:p-8"
    >
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glowBg }}
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eff6ff] text-[#2563eb] transition-colors duration-300 group-hover:bg-[#2563eb] group-hover:text-white">
            <Icon size={20} strokeWidth={2} />
          </span>
          <span className="rounded-full border border-[#0d0e12]/10 bg-[#f8f7f4] px-3 py-1 text-[11px] font-semibold text-[#525563]">
            {service.metrics}
          </span>
        </div>

        <p className="mt-7 text-xs font-bold uppercase tracking-[0.14em] text-[#2563eb]">
          {service.number} / Layanan
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[#0d0e12]">
          {service.title}
        </h3>
        <p className="mt-2 text-sm font-medium text-[#0d0e12]/80">{service.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-[#525563]">{service.description}</p>
      </div>

      <div className="relative z-10 mt-8 border-t border-[#0d0e12]/8 pt-5">
        <ul className="space-y-2">
          {service.deliverables.map((item) => (
            <li key={item} className="flex items-center gap-2 text-xs font-medium text-[#0d0e12]/80">
              <Check size={14} className="shrink-0 text-[#2563eb]" />
              {item}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onSelect(service.selectValue)}
          className="mt-6 inline-flex w-full items-center justify-between rounded-full border border-[#0d0e12]/12 bg-[#f8f7f4] px-4 py-2.5 text-xs font-semibold text-[#0d0e12] transition-colors group-hover:border-[#2563eb] group-hover:bg-[#2563eb] group-hover:text-white"
        >
          <span>Diskusikan layanan ini</span>
          <ArrowUpRight size={15} strokeWidth={2} />
        </button>
      </div>
    </motion.article>
  );
}

export function Storytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const bgColor = useTransform(scrollYProgress, [0.28, 0.52], ["#0d0e12", "#f8f7f4"]);
  const problemOpacity = useTransform(scrollYProgress, [0.3, 0.5], [1, 0.35]);

  const handleSelectService = (value: string) => {
    window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: value }));
    const contactEl = document.getElementById("kontak");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      ref={containerRef}
      style={reduceMotion ? { backgroundColor: "#0d0e12" } : { backgroundColor: bgColor }}
      className="relative overflow-hidden"
    >
      {/* Part 1: Problem — Deep Charcoal Black (#0D0E12) */}
      <section className="relative py-28 text-white md:py-40">
        <TopoPattern theme="dark" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(37,99,235,0.22) 0%, rgba(13,14,18,0) 70%)",
            filter: "blur(32px)",
          }}
        />

        <motion.div
          style={reduceMotion ? undefined : { opacity: problemOpacity }}
          className="shell relative z-10"
        >
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-semibold text-[#60a5fa]">
              <MessageSquareOff size={14} />
              Masalah yang sering dialami bisnis berkembang
            </span>

            <h2 className="mt-7 font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.04em] text-white">
              CALON PELANGGAN MASIH HARUS CHAT UNTUK TAHU SEMUA?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
              Setiap kali prospek harus menunggu balasan chat hanya untuk tahu harga, layanan, atau
              portofolio, sebagian besar dari mereka langsung menutup tab dan pindah ke kompetitor
              yang informasinya lebih jelas.
            </p>

            <div className="mt-10 grid gap-3 text-left sm:grid-cols-3">
              {painPoints.map((point, index) => (
                <div
                  key={point}
                  className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm"
                >
                  <span className="font-display text-xs font-bold text-[#60a5fa]">
                    0{index + 1}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Part 2: Solution — Smooth transition to Warm Off-White (#F8F7F4) */}
      <section
        id="layanan"
        className={`relative py-28 md:py-36 ${reduceMotion ? "bg-canvas" : ""}`}
      >
        <div className="shell relative z-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-4 py-1.5 text-xs font-semibold text-[#1e40af]">
              ✦ Solusi Lumora
            </span>
            <h2 className="mt-6 font-display text-[clamp(2.35rem,5.4vw,4.6rem)] font-bold uppercase leading-[0.98] tracking-[-0.04em] text-[#0d0e12]">
              WEBSITE BAGUS BUKAN CUMA{" "}
              <span className="text-[#2563eb]">SOAL TAMPILAN.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#525563]">
              Website adalah sales terbaikmu yang bekerja 24/7. Kami bangun struktur, visual, dan
              performa yang membuat calon klien paham dalam hitungan detik—lalu yakin menghubungi.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {bentoServices.map((service, index) => (
              <BentoCard
                key={service.id}
                service={service}
                index={index}
                onSelect={handleSelectService}
              />
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
