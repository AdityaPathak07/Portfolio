"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { portfolioData, type SkillOrbitItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillsUniverse } from "@/components/SkillsUniverse";
import { Reveal } from "@/components/Reveal";

const SKILL_TO_CATEGORY: Record<SkillOrbitItem["iconKey"], string> = {
  openai: "SK-01",
  claude: "SK-01",
  gemini: "SK-01",
  langgraph: "SK-03",
  langchain: "SK-03",
  pinecone: "SK-04",
  qdrant: "SK-04",
  redis: "SK-04",
  postgresql: "SK-04",
  python: "SK-06",
  fastapi: "SK-06",
  docker: "SK-06",
  aws: "SK-06",
  react: "SK-06",
  wordpress: "SK-06",
  streamlit: "SK-02",
};

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<SkillOrbitItem | null>(
    portfolioData.skillOrbit[2] ?? null
  );
  const [activeCategoryCode, setActiveCategoryCode] = useState<string | null>(
    null
  );

  const highlightedCode = useMemo(() => {
    if (activeCategoryCode) return activeCategoryCode;
    if (selectedSkill) return SKILL_TO_CATEGORY[selectedSkill.iconKey];
    return null;
  }, [activeCategoryCode, selectedSkill]);

  const handleSelectSkill = (skill: SkillOrbitItem) => {
    setSelectedSkill(skill);
    setActiveCategoryCode(null);
  };

  return (
    <section id="skills" className="py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            index="04"
            kicker="TECHNICAL CRAFT"
            title="Skills & AI Stack"
            subtitle="Interactive 3D stack universe and specification matrix across LLMs, RAG pipelines, agent orchestration, vector stores, and cloud infrastructure."
          />
        </Reveal>

        {/* Full-Width Large 3D Skills Globe Showcase */}
        <Reveal delayMs={80}>
          <div className="editorial-card rounded-3xl p-6 sm:p-10 mb-8 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#93c5fd]">
                <Sparkles className="w-4 h-4 text-[#a78bfa]" />
                <span>3D TECH UNIVERSE</span>
              </div>

              {selectedSkill && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b0c10]/85 border border-[#60a5fa]/40 font-mono text-xs">
                  <span className="text-[#9ca3af]">ACTIVE NODE:</span>
                  <span className="text-white font-semibold">
                    {selectedSkill.name}
                  </span>
                  <span className="text-[#a78bfa]">
                    ({SKILL_TO_CATEGORY[selectedSkill.iconKey]})
                  </span>
                </div>
              )}
            </div>

            <SkillsUniverse
              selectedSkill={selectedSkill}
              onSelectSkill={handleSelectSkill}
            />
          </div>
        </Reveal>

        {/* Interactive Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setActiveCategoryCode(null)}
            className={`font-mono text-xs px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
              activeCategoryCode === null
                ? "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] border-transparent text-white"
                : "bg-white/[0.04] border-white/10 text-[#9ca3af] hover:text-white"
            }`}
          >
            ALL CATEGORIES
          </button>
          {portfolioData.skillCategories.map((cat) => (
            <button
              key={cat.code}
              type="button"
              onClick={() =>
                setActiveCategoryCode(
                  activeCategoryCode === cat.code ? null : cat.code
                )
              }
              className={`font-mono text-xs px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                activeCategoryCode === cat.code
                  ? "bg-[#3b82f6]/20 border-[#60a5fa] text-white"
                  : "bg-white/[0.04] border-white/10 text-[#9ca3af] hover:text-white"
              }`}
            >
              {cat.code} &middot; {cat.title}
            </button>
          ))}
        </div>

        {/* Bento Skill Specification Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioData.skillCategories.map((cat, idx) => {
            const isHighlighted = highlightedCode === cat.code;
            return (
              <Reveal
                key={cat.code}
                delayMs={idx * 70}
                className={
                  idx >= 3 && portfolioData.skillCategories.length === 5
                    ? "lg:col-span-1"
                    : ""
                }
              >
                <div
                  onClick={() =>
                    setActiveCategoryCode(
                      activeCategoryCode === cat.code ? null : cat.code
                    )
                  }
                  className={`editorial-card rounded-2xl p-6 h-full cursor-pointer ${
                    isHighlighted
                      ? "!border-[#60a5fa]/70 !bg-[#171b2b] shadow-[0_0_32px_rgba(59,130,246,0.22)]"
                      : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] tracking-widest text-[#60a5fa]">
                      {cat.code}
                    </span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] ${
                        isHighlighted ? "animate-pulse" : ""
                      }`}
                    />
                  </div>

                  <h3 className="font-display text-xl font-bold text-white">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#9ca3af] leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 gap-2">
                    {cat.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-xs sm:text-[13px] text-[#e5e7eb]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
