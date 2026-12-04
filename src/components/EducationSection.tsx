import React from "react";
import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function EducationSection() {
  return (
    <section id="education" className="py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            index="05"
            kicker="ACADEMIC RECORD"
            title="Education"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.education.map((edu, idx) => (
            <Reveal key={edu.id} delayMs={idx * 100}>
              <article className="editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6]/20 to-[#8b5cf6]/20 border border-white/10 flex items-center justify-center text-[#93c5fd]">
                      <GraduationCap className="w-5 h-5" />
                    </span>
                    <span
                      className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${
                        edu.status === "IN PROGRESS"
                          ? "bg-[#3b82f6]/15 border-[#3b82f6]/40 text-[#93c5fd]"
                          : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#c4b5fd]">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#9ca3af]">
                    {edu.period}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  {edu.focus.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#d1d5db]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
