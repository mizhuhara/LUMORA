import { Quote } from "lucide-react";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section className="overflow-hidden border-t border-[#0d0e12]/8 bg-canvas py-24 md:py-28">
      <div className="shell">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3.5 py-1 text-xs font-semibold text-[#1e40af]">
              ✦ Kata Klien
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold uppercase leading-[1] tracking-[-0.04em] text-[#0d0e12]">
              DIPERCAYA BRAND YANG{" "}
              <span className="text-[#2563eb]">SIAP NAIK KELAS.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-[#525563]">
            Cerita nyata dari founder dan tim yang sudah meluncurkan website bersama Lumora.
          </p>
        </div>
      </div>

      <div className="marquee-wrap mt-12 overflow-hidden py-4">
        <div className="marquee-track flex items-stretch gap-6">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex items-stretch gap-6"
              aria-hidden={copy === 1}
            >
              {testimonials.map((item, idx) => (
                <article
                  key={`${copy}-${item.name}`}
                  className={`flex w-[320px] shrink-0 flex-col justify-between rounded-3xl border border-[#0d0e12]/10 bg-white p-6 shadow-[0_14px_38px_rgba(13,14,18,0.05)] transition-transform duration-300 hover:rotate-0 sm:w-[370px] ${
                    idx % 2 === 0 ? "-rotate-1" : "rotate-1"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eff6ff] text-[#2563eb]">
                        <Quote size={16} />
                      </span>
                      <span className="rounded-full bg-[#f8f7f4] px-3 py-1 text-[11px] font-semibold text-[#525563]">
                        {item.tag}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#0d0e12]/85">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#0d0e12]/8 pt-4">
                    <p className="font-display text-sm font-bold text-[#0d0e12]">{item.name}</p>
                    <p className="text-xs text-[#525563]">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
