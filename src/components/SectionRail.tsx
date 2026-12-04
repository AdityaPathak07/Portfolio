"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUp,
  Briefcase,
  Code2,
  Cpu,
  FolderGit2,
  GraduationCap,
  Mail,
  User,
} from "lucide-react";

const LOGO_GIF_URL =
  "https://syedfaizali.vercel.app/assets/wired-flat-1764-pushups-hover-pinch-ClW-kb93.gif";

const RAIL_SECTIONS = [
  { id: "home", label: "Home", icon: Code2 },
  { id: "about", label: "Summary", icon: User },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

export function SectionRail() {
  const [activeId, setActiveId] = useState<string>("home");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const sections = RAIL_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -48% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Section timeline"
      className="hidden lg:flex fixed right-4 xl:right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3"
    >
      <div className="relative flex flex-col items-center gap-3.5 py-2">
        {/* Vertical glowing timeline spine */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#3b82f6]/50 via-[#8b5cf6]/35 to-[#3b82f6]/50 pointer-events-none"
        />

        {RAIL_SECTIONS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-label={`Jump to ${item.label}`}
              className="group relative z-10 flex items-center justify-center w-9 h-9 cursor-pointer focus:outline-none"
            >
              {/* Slide-out label tooltip */}
              <span
                className={`pointer-events-none absolute right-11 px-2.5 py-1 rounded-md bg-[#12141c]/95 border font-mono text-[11px] whitespace-nowrap shadow-xl transition-all duration-200 ${
                  isActive
                    ? "border-[#60a5fa]/50 text-[#93c5fd] opacity-0 group-hover:opacity-100 translate-x-0"
                    : "border-white/10 text-[#e5e7eb] opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0"
                }`}
              >
                {item.label}
              </span>

              {isActive ? (
                <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-[#12141c] border border-[#60a5fa] text-[#93c5fd] shadow-[0_0_18px_rgba(59,130,246,0.45)] transition-transform duration-300 scale-105">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-1.5 rounded-full border border-dashed border-[#8b5cf6]/65 animate-[spin_12s_linear_infinite]"
                  />
                  <Icon className="w-4 h-4" />
                </span>
              ) : (
                <span className="w-2.5 h-2.5 rounded-full bg-[#12141c] border border-white/30 group-hover:border-[#60a5fa] group-hover:bg-[#3b82f6]/30 group-hover:scale-125 transition-all duration-200" />
              )}
            </button>
          );
        })}
      </div>

      {/* Animated Logo Badge at bottom of rail */}
      <button
        type="button"
        onClick={() => scrollTo("about")}
        aria-label="Go to Summary"
        title="Aditya Pathak"
        className="w-9 h-9 rounded-full overflow-hidden bg-white p-0.5 border border-[#8b5cf6]/70 shadow-[0_0_16px_rgba(139,92,246,0.35)] hover:scale-110 transition-transform cursor-pointer"
      >
        <img
          src={LOGO_GIF_URL}
          alt="Aditya Pathak"
          className="w-full h-full object-contain rounded-full"
        />
      </button>

      {/* Back to top button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        title="Back to top"
        className={`flex items-center justify-center w-9 h-9 rounded-full bg-[#12141c] border border-[#3b82f6]/45 text-[#93c5fd] hover:bg-gradient-to-br hover:from-[#3b82f6] hover:to-[#8b5cf6] hover:text-white transition-all duration-300 cursor-pointer ${
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </aside>
  );
}
