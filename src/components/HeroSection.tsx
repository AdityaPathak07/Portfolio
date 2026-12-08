"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Pause,
  Phone,
  Play,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const GREETINGS = ["Hello", "नमस्ते", "Welcome"];

const PIPELINE_STAGES = [
  {
    id: "guardrails",
    step: "01",
    label: "Guardrails",
    detail: "Prompt validation & schema safety checks active",
  },
  {
    id: "supervisor",
    step: "02",
    label: "Supervisor",
    detail: "LangGraph router dispatches intent to specialized nodes",
  },
  {
    id: "agents",
    step: "03",
    label: "Sub-Agents",
    detail: "Itinerary, Booking & Budget agents execute in parallel",
  },
  {
    id: "hitl",
    step: "04",
    label: "HITL Gate",
    detail: "Stateful pause for human approval before final commit",
  },
  {
    id: "mcp",
    step: "05",
    label: "MCP Tools",
    detail: "FastAPI + custom MCP servers sync external APIs & state",
  },
] as const;

export function HeroSection() {
  const { profile } = portfolioData;
  const [greetingIdx, setGreetingIdx] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setGreetingIdx((prev) => (prev + 1) % GREETINGS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const activeStage = PIPELINE_STAGES[stageIdx];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Editorial Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display font-extrabold text-[15vw] leading-none tracking-tighter text-white/[0.022] whitespace-nowrap"
      >
        GENAI &bull; SYSTEMS
      </div>

      <div className="relative max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Rotating Multilingual Greeting Kicker */}
          <div className="animate-fade-in inline-flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
            <span className="px-2.5 py-1 rounded-full bg-[#3b82f6]/15 border border-[#3b82f6]/35 text-[#93c5fd] transition-all duration-300">
              {GREETINGS[greetingIdx]}
            </span>
            <span className="text-white/30">&mdash;</span>
            <span className="text-[#c4b5fd]">{profile.greetingPrefix}</span>
          </div>

          {/* Solid + Hollow Outlined Editorial Display Name */}
          <div className="animate-fade-in delay-100">
            <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.94] text-5xl sm:text-7xl lg:text-[82px]">
              <span className="block text-white">{profile.firstName}</span>
              <span className="block text-outline-accent mt-1 cursor-default">
                {profile.lastName}
              </span>
            </h1>
          </div>

          {/* Positioning Headline */}
          <p className="animate-fade-in delay-200 text-lg sm:text-xl font-medium text-[#e5e7eb] max-w-2xl leading-snug">
            {profile.headline}
          </p>

          {/* Concise Resume Context */}
          <p className="animate-fade-in delay-200 text-sm sm:text-[15px] text-[#9ca3af] max-w-xl leading-relaxed">
            3+ years building production web applications, LLM chatbots, RAG
            pipelines, and multi-agent workflows with LangGraph, MCP, FastAPI,
            vector databases, guardrails, and Human-in-the-Loop control.
          </p>

          {/* Primary CTAs + Direct Links (No GitHub) */}
          <div className="animate-fade-in delay-300 flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#3b82f6] via-[#6366f1] to-[#8b5cf6] animate-gradient-flow text-white font-semibold text-sm shadow-[0_10px_30px_-8px_rgba(59,130,246,0.55)] hover:shadow-[0_16px_38px_-6px_rgba(139,92,246,0.7)] transition-all hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href={profile.resumeUrl}
              download="Aditya-Pathak-Resume.pdf"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 hover:border-[#60a5fa]/50 text-white font-semibold text-sm transition-all hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4 text-[#93c5fd] transition-transform group-hover:translate-y-0.5" />
              <span>Resume PDF</span>
            </a>

            <div className="flex items-center gap-2 ml-1">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/[0.04] hover:bg-[#3b82f6]/20 border border-white/10 hover:border-[#3b82f6]/60 flex items-center justify-center text-[#d1d5db] hover:text-white transition-all hover:-translate-y-0.5"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Aditya Pathak"
                title={profile.email}
                className="w-10 h-10 rounded-full bg-white/[0.04] hover:bg-[#8b5cf6]/20 border border-white/10 hover:border-[#8b5cf6]/60 flex items-center justify-center text-[#d1d5db] hover:text-white transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="w-10 h-10 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-white/30 flex items-center justify-center text-[#d1d5db] hover:text-white transition-all hover:-translate-y-0.5"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={`tel:${profile.phone}`}
                aria-label="Call Aditya Pathak"
                title={profile.phone}
                className="w-10 h-10 rounded-full bg-white/[0.04] hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/60 flex items-center justify-center text-[#d1d5db] hover:text-white transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Editorial Column: Currently + Interactive Agentic Pipeline */}
        <div className="lg:col-span-5 animate-fade-in delay-200 space-y-4">
          {/* Currently Card */}
          <div className="editorial-card animate-float-slow rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]" />
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="font-mono text-[11px] tracking-widest text-[#93c5fd] uppercase">
                {profile.currentFocus.label}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {profile.availability}
              </span>
            </div>

            <h2 className="font-display text-lg font-bold text-white leading-snug">
              {profile.currentFocus.title}
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {profile.currentFocus.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#3b82f6]/10 border border-[#3b82f6]/25 text-[#bfdbfe] hover:bg-[#3b82f6]/20 hover:border-[#60a5fa]/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Agentic Pipeline Simulator */}
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0f1118] shadow-2xl">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#161923] border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#8b5cf6]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>

              <span className="font-mono text-[11px] text-[#9ca3af] flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#a78bfa]" />
                agent_pipeline.py
              </span>

              <button
                type="button"
                onClick={() => setAutoCycle((prev) => !prev)}
                aria-label={autoCycle ? "Pause pipeline simulation" : "Play pipeline simulation"}
                className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.06] hover:bg-white/[0.12] text-[#d1d5db] cursor-pointer transition-colors"
              >
                {autoCycle ? (
                  <>
                    <Pause className="w-2.5 h-2.5" />
                    <span>LIVE</span>
                  </>
                ) : (
                  <>
                    <Play className="w-2.5 h-2.5" />
                    <span>PAUSED</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Clickable Stage Pills */}
              <div className="flex flex-wrap gap-1.5">
                {PIPELINE_STAGES.map((stage, idx) => {
                  const active = idx === stageIdx;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setStageIdx(idx);
                        setAutoCycle(false);
                      }}
                      className={`font-mono text-[11px] px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                        active
                          ? "bg-gradient-to-r from-[#3b82f6]/25 to-[#8b5cf6]/25 border-[#60a5fa]/60 text-white shadow-[0_0_12px_rgba(59,130,246,0.28)]"
                          : "bg-white/[0.03] border-white/10 text-[#9ca3af] hover:text-white hover:border-white/25"
                      }`}
                    >
                      <span className="text-[#60a5fa] mr-1">{stage.step}</span>
                      {stage.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Output */}
              <div className="rounded-xl bg-[#0b0c10]/90 border border-white/10 p-3.5 font-mono text-xs">
                <div className="flex items-center justify-between text-[11px] text-[#93c5fd] mb-1">
                  <span>
                    STEP {activeStage.step} :: {activeStage.label.toUpperCase()}
                  </span>
                  <span className="text-emerald-400">RUNNING</span>
                </div>
                <p className="text-[#d1d5db] leading-relaxed">
                  &gt; {activeStage.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
