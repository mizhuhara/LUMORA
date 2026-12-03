import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/content";
import { LumoraLogo } from "./lumora-logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#090a0d] py-10 text-white">
      <div className="shell flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <a href="#home" aria-label="Lumora, kembali ke atas">
            <LumoraLogo theme="dark" size="sm" />
          </a>
          <p className="text-xs text-white/55">{site.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-white/60">
          <span>© 2026 {site.name}. All rights reserved.</span>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-semibold text-white transition-colors hover:border-[#2563eb] hover:bg-[#2563eb]"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            {site.handle}
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
