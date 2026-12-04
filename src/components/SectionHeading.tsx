import React from "react";

interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  index,
  kicker,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-widest uppercase text-[#93c5fd] mb-3">
        <span className="px-2 py-0.5 rounded bg-[#3b82f6]/15 border border-[#3b82f6]/30 text-[#60a5fa]">
          {index}
        </span>
        <span className="text-white/30">/</span>
        <span className="text-[#c4b5fd]">{kicker}</span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight text-white leading-[1.1]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-[#9ca3af] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
