import React from "react";
import { ChevronRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            index="03"
            kicker="CAREER LEDGER"
            title="Work Experience"
            subtitle="Shipping high-traffic web applications, modular React interfaces, REST integrations, and measurable organic growth."
          />
        </Reveal>

        <div className="space-y-6">
          {portfolioData.experience.map((exp, idx) => (
            <Reveal key={exp.id} delayMs={idx * 100}>
              <article className="editorial-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-white/10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#8b5cf6]/15 border border-[#8b5cf6]/35 text-[#c4b5fd]">
                        {exp.badge}
                      </span>
                      <span className="font-mono text-xs text-[#9ca3af]">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-white">
                      {exp.company}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs sm:text-sm text-[#60a5fa]">
                      {exp.role}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#d1d5db] leading-relaxed"
                    >
                      <ChevronRight className="w-4 h-4 text-[#8b5cf6] mt-0.5 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#d1d5db] hover:border-[#60a5fa]/40 transition-colors"
                    >
                      {tag}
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
