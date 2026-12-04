"use client";

import React, { useEffect, useRef, useState } from "react";
import { Layers, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

function AnimatedMetric({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const match = value.match(/^([^0-9]*)(\d+)(.*)$/);
    if (!match) return;

    const prefix = match[1];
    const target = Number(match[2]);
    const suffix = match[3];

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();

        const duration = 900;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(target * eased);
          setDisplay(`${prefix}${current}${suffix}`);
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="editorial-card rounded-2xl p-5 sm:p-6 text-center"
    >
      <div className="font-display text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#60a5fa] to-[#a78bfa] bg-clip-text text-transparent">
        {display}
      </div>
      <div className="mt-2 font-mono text-[11px] tracking-wider text-[#9ca3af] uppercase">
        {label}
      </div>
    </div>
  );
}

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            index="01"
            kicker="SUMMARY & CRAFT"
            title="Engineering reliable AI & web systems."
          />
        </Reveal>

        {/* Editorial Pull Quote Summary */}
        <Reveal delayMs={80}>
          <blockquote className="editorial-card rounded-2xl p-6 sm:p-8 border-l-4 border-l-[#8b5cf6] mb-8">
            <div className="font-mono text-[11px] tracking-widest uppercase text-[#a78bfa] mb-3">
              // PROFESSIONAL SUMMARY
            </div>
            <p className="text-base sm:text-lg text-[#f3f4f6] leading-relaxed font-normal">
              {about.summary}
            </p>
          </blockquote>
        </Reveal>

        {/* Two Architectural Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {about.pillars.map((pillar, idx) => (
            <Reveal key={pillar.code} delayMs={120 + idx * 90}>
              <div className="editorial-card rounded-2xl p-6 sm:p-7 h-full">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-xs tracking-wider text-[#60a5fa]">
                    {pillar.code}
                  </span>
                  <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3b82f6]/15 to-[#8b5cf6]/15 border border-white/10 flex items-center justify-center text-[#a78bfa]">
                    {idx === 0 ? (
                      <Sparkles className="w-4 h-4" />
                    ) : (
                      <Layers className="w-4 h-4" />
                    )}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#9ca3af] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 4-Card Animated Career Telemetry Strip */}
        <Reveal delayMs={200}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {about.metrics.map((metric) => (
              <AnimatedMetric
                key={metric.label}
                value={metric.value}
                label={metric.label}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
