"use client";

import React, { useEffect, useState } from "react";
import {
  Briefcase,
  Cpu,
  Download,
  FolderGit2,
  GraduationCap,
  Mail,
  User,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const LOGO_GIF_URL =
  "https://syedfaizali.vercel.app/assets/wired-flat-1764-pushups-hover-pinch-ClW-kb93.gif";

const NAV_LINKS = [
  { id: "about", label: "SUMMARY", icon: User },
  { id: "projects", label: "PROJECTS", icon: FolderGit2 },
  { id: "experience", label: "EXPERIENCE", icon: Briefcase },
  { id: "skills", label: "SKILLS", icon: Cpu },
  { id: "education", label: "EDUCATION", icon: GraduationCap },
  { id: "contact", label: "CONTACT", icon: Mail },
] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("about");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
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
      { rootMargin: "-25% 0px -50% 0px", threshold: [0.1, 0.3, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-white/5 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#3b82f6] via-[#6366f1] to-[#8b5cf6] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating Editorial Pill Header */}
      <header className="fixed top-3.5 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto rounded-full bg-[#12141c]/85 backdrop-blur-md border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.45)] px-3.5 sm:px-5 py-2 flex items-center justify-between gap-4">
          {/* Animated GIF Logo + Name */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
          >
            <span className="w-9 h-9 rounded-full overflow-hidden bg-white p-0.5 ring-2 ring-[#3b82f6]/50 group-hover:ring-[#8b5cf6] transition-all shadow-[0_0_16px_rgba(99,102,241,0.45)] flex-shrink-0">
              <img
                src={LOGO_GIF_URL}
                alt={`${portfolioData.profile.name} animated logo`}
                className="w-full h-full object-contain rounded-full"
              />
            </span>
            <div className="text-left hidden sm:block">
              <div className="font-display text-xs font-bold tracking-wide text-white leading-tight group-hover:text-[#93c5fd] transition-colors">
                {portfolioData.profile.name.toUpperCase()}
              </div>
              <div className="font-mono text-[10px] text-[#9ca3af] leading-tight">
                GENAI &amp; BACKEND
              </div>
            </div>
          </button>

          {/* Slash-Delimited Desktop Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1.5 lg:gap-2.5 font-mono text-[11px] tracking-wider"
          >
            {NAV_LINKS.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <React.Fragment key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`relative px-1.5 py-1 transition-colors cursor-pointer ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-[#9ca3af] hover:text-white"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute left-1.5 right-1.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]" />
                    )}
                  </button>
                  {idx < NAV_LINKS.length - 1 && (
                    <span className="text-white/20 select-none">/</span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Right Availability + Resume Quick CTA */}
          <div className="flex items-center gap-2.5">
            <span className="hidden lg:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#d1d5db]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{portfolioData.profile.availability}</span>
            </span>

            <a
              href={portfolioData.profile.resumeUrl}
              download="Aditya-Pathak-Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-95 text-white font-mono text-[11px] font-semibold transition-all hover:scale-[1.03] shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>RESUME</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Dock */}
      <nav
        aria-label="Mobile section navigation"
        className="md:hidden fixed bottom-3 left-3 right-3 z-50 rounded-2xl bg-[#12141c]/92 backdrop-blur-md border border-white/10 px-2 py-2 flex items-center justify-around shadow-2xl"
      >
        {NAV_LINKS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-label={item.label}
              className={`p-2 rounded-xl transition-all cursor-pointer ${
                isActive
                  ? "bg-gradient-to-br from-[#3b82f6]/25 to-[#8b5cf6]/25 text-[#93c5fd] border border-[#3b82f6]/40"
                  : "text-[#9ca3af] hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
            </button>
          );
        })}
      </nav>
    </>
  );
}
