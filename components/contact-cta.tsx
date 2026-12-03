"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MessageCircle, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { budgetRanges, SELECT_SERVICE_EVENT, site, websiteTypes } from "@/lib/content";
import { TopoPattern } from "./topo-pattern";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#3b82f6] focus:bg-white/[0.08] focus:outline-none";

export function ContactCta() {
  const reduceMotion = useReducedMotion();
  const [selectedType, setSelectedType] = useState(websiteTypes[0]);
  const [selectedBudget, setSelectedBudget] = useState(budgetRanges[1]);
  const [statusNote, setStatusNote] = useState("");

  useEffect(() => {
    const onSelect = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail && websiteTypes.includes(custom.detail)) {
        setSelectedType(custom.detail);
      }
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const text = [
      "Halo Lumora, saya ingin konsultasi pembuatan website.",
      "",
      `Nama: ${String(data.get("nama") ?? "")}`,
      `Jenis Website: ${selectedType}`,
      `Estimasi Budget: ${selectedBudget}`,
      "",
      "Detail Proyek:",
      String(data.get("pesan") ?? ""),
    ].join("\n");

    const waUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    const link = document.createElement("a");
    link.href = waUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();

    setStatusNote("Brief proyek siap dikirim ke WhatsApp Lumora.");
  };

  const directWaHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Halo Lumora, saya ingin diskusi pembuatan website untuk bisnis saya.",
  )}`;

  return (
    <section
      id="kontak"
      className="relative overflow-hidden bg-obsidian py-24 text-white md:py-32"
    >
      <TopoPattern theme="dark" />

      {/* Glowing Electric Royal Blue Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.34) 0%, rgba(30,64,175,0.16) 45%, rgba(13,14,18,0) 74%)",
          filter: "blur(36px)",
        }}
      />

      <div className="shell relative z-10 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-[#60a5fa]">
            ✦ Mulai Proyek Bersama Lumora
          </span>

          <h2 className="mt-6 font-display text-[clamp(2.4rem,5.4vw,4.4rem)] font-bold uppercase leading-[0.96] tracking-[-0.04em] text-white">
            SIAP UBAH IDE KAMU JADI{" "}
            <span className="text-[#3b82f6]">WEBSITE BERKELAS?</span>
          </h2>

          <p className="mt-5 max-w-md text-base leading-relaxed text-white/65">
            Ceritakan target bisnismu dalam 1 menit. Konsultasi awal gratis—kami bantu petakan
            struktur, estimasi waktu, dan solusi paling tepat.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={directWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-[#062111] transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle size={17} strokeWidth={2.2} />
              Chat via WhatsApp
              <ArrowUpRight size={15} strokeWidth={2.2} />
            </a>

            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white/85 transition-colors hover:border-white/35 hover:text-white"
            >
              {site.email}
            </a>
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-xl md:p-8"
        >
          <div>
            <label htmlFor="nama" className="block text-xs font-semibold text-white/90">
              Nama
            </label>
            <input
              id="nama"
              name="nama"
              type="text"
              required
              autoComplete="name"
              placeholder="Nama kamu atau nama brand"
              className={fieldClass}
            />
          </div>

          <div className="mt-5">
            <span className="block text-xs font-semibold text-white/90">Jenis Website</span>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Pilih jenis website">
              {websiteTypes.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedType(type)}
                    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#2563eb] bg-[#2563eb] text-white shadow-[0_6px_18px_rgba(37,99,235,0.4)]"
                        : "border-white/12 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            <span className="block text-xs font-semibold text-white/90">Estimasi Budget</span>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Pilih estimasi budget">
              {budgetRanges.map((range) => {
                const active = selectedBudget === range;
                return (
                  <button
                    key={range}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedBudget(range)}
                    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-white bg-white text-[#0d0e12]"
                        : "border-white/12 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {range}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="pesan" className="block text-xs font-semibold text-white/90">
              Pesan
            </label>
            <textarea
              id="pesan"
              name="pesan"
              rows={3}
              required
              placeholder="Ceritakan singkat tentang bisnis, fitur yang diinginkan, dan target waktu..."
              className={fieldClass}
            />
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1e40af] to-[#2563eb] px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(37,99,235,0.4)] transition-transform hover:-translate-y-0.5"
          >
            <Send size={15} />
            Kirim Brief Proyek
          </button>

          <p role="status" aria-live="polite" className="mt-3 min-h-5 text-center text-xs text-[#93c5fd]">
            {statusNote}
          </p>
        </motion.form>
      </div>
    </section>
  );
}
