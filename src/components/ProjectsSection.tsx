"use client";

import React, { useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp, Cpu, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(
    portfolioData.projects[0]?.id ?? null
  );
  const [activeNodeByProject, setActiveNodeByProject] = useState<
    Record<string, number>
  >({});

  return (
    <section id="projects" className="py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            index="02"
            kicker="SELECTED WORK"
            title="AI Systems & Case Studies"
            subtitle="Production-grade multi-agent orchestration and multimodal retrieval pipelines built for reliability and source-grounded accuracy."
          />
        </Reveal>

        <div className="space-y-6">
          {portfolioData.projects.map((project, pIdx) => {
            const isExpanded = expandedId === project.id;
            const flowNodes = project.architectureNote
              .split("->")
              .map((s) => s.trim());
            const activeNode = activeNodeByProject[project.id] ?? 0;

            return (
              <Reveal key={project.id} delayMs={pIdx * 100}>
                <article className="editorial-card rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-gradient-to-r from-[#3b82f6]/20 to-[#8b5cf6]/20 border border-[#6366f1]/40 text-[#c4b5fd]">
                        [{project.index}]
                      </span>
                      <span className="font-mono text-xs tracking-wider uppercase text-[#93c5fd]">
                        {project.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : project.id)
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-[#60a5fa]/50 font-mono text-[11px] text-[#d1d5db] transition-all cursor-pointer"
                    >
                      <Cpu className="w-3.5 h-3.5 text-[#60a5fa]" />
                      <span>
                        {isExpanded ? "Hide Architecture" : "Explore Architecture"}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs tracking-widest uppercase text-[#a78bfa]">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm sm:text-[15px] text-[#d1d5db] leading-relaxed max-w-4xl">
                    {project.summary}
                  </p>

                  {/* Bullet highlights */}
                  <ul className="mt-5 space-y-2.5">
                    {project.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-xs sm:text-sm text-[#9ca3af] leading-relaxed"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Execution Flow Explorer */}
                  {isExpanded && (
                    <div className="mt-5 rounded-xl bg-[#0b0c10]/90 border border-[#3b82f6]/30 p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2 font-mono text-[11px] text-[#93c5fd] uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5 text-[#a78bfa]" />
                          <span>Interactive Execution Flow</span>
                        </div>
                        <span className="font-mono text-[10px] text-[#9ca3af]">
                          Click node {activeNode + 1}/{flowNodes.length}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {flowNodes.map((node, nIdx) => {
                          const isNodeActive = nIdx === activeNode;
                          return (
                            <React.Fragment key={node}>
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveNodeByProject((prev) => ({
                                    ...prev,
                                    [project.id]: nIdx,
                                  }))
                                }
                                className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                                  isNodeActive
                                    ? "bg-gradient-to-r from-[#3b82f6]/25 to-[#8b5cf6]/25 border-[#60a5fa] text-white shadow-[0_0_16px_rgba(59,130,246,0.3)] scale-[1.03]"
                                    : "bg-white/[0.03] border-white/10 text-[#9ca3af] hover:text-white hover:border-white/25"
                                }`}
                              >
                                <span className="text-[#60a5fa] mr-1.5">
                                  0{nIdx + 1}
                                </span>
                                {node}
                              </button>
                              {nIdx < flowNodes.length - 1 && (
                                <ArrowRight
                                  className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${
                                    nIdx < activeNode
                                      ? "text-[#60a5fa]"
                                      : "text-white/25"
                                  }`}
                                />
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Tech Stack Pills */}
                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-3 py-1 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/25 text-[#bfdbfe] hover:bg-[#3b82f6]/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
