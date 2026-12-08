"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Github,
  Linkedin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type TouchedState = Record<keyof FormValues, boolean>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const INITIAL_TOUCHED: TouchedState = {
  name: false,
  email: false,
  subject: false,
  message: false,
};

function validateForm(
  values: FormValues
): Partial<Record<keyof FormValues, string>> {
  const errors: Partial<Record<keyof FormValues, string>> = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters)";
  }

  const emailTrimmed = values.email.trim();
  if (!emailTrimmed) {
    errors.email = "Please enter your email address";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = "Please enter a valid email address";
  }

  if (values.subject.trim().length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters)";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters)";
  }

  return errors;
}

export function ContactSection() {
  const { profile } = portfolioData;
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<TouchedState>(INITIAL_TOUCHED);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState<string>("--:-- IST");
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime("IST");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const errors = useMemo(() => validateForm(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (submitStatus) setSubmitStatus(null);
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (!isValid || submitting) return;

    setSubmitting(true);
    setSubmitStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }
      setSubmitStatus({
        type: "success",
        text: data.message || "Message transmitted! Thank you for reaching out.",
      });
      setValues(INITIAL_VALUES);
      setTouched(INITIAL_TOUCHED);
    } catch (err) {
      setSubmitStatus({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Network error while sending message.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl bg-[#0b0c10]/90 border border-white/10 px-4 py-3 text-sm text-white placeholder-[#71717a] transition-all focus:outline-none focus:border-[#60a5fa] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.16)]";

  return (
    <>
      <section id="contact" className="py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionHeading
              index="06"
              kicker="GET IN TOUCH"
              title="Have an AI system or product in mind? Let's build something exceptional."
              subtitle="Open to full-time Software Engineering, GenAI / Agentic AI, and Backend roles."
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Direct Contact Card */}
            <div className="lg:col-span-5 editorial-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-widest uppercase text-[#93c5fd]">
                    DIRECT EMAIL &amp; PHONE
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9ca3af]">
                    <Clock className="w-3.5 h-3.5 text-[#a78bfa]" />
                    <span>{localTime}</span>
                  </span>
                </div>

                {/* Email Row + Copy Button */}
                <div className="rounded-xl bg-[#0b0c10]/85 border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-mono text-xs sm:text-sm text-white hover:text-[#93c5fd] transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#0b0c10] hover:bg-[#e5e7eb] font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY EMAIL</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <a
                  href={`tel:${profile.phone}`}
                  className="rounded-xl bg-[#0b0c10]/85 border border-white/10 hover:border-[#3b82f6]/40 p-4 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm">
                    <Phone className="w-4 h-4 text-[#60a5fa]" />
                    <span className="text-[#c4b5fd] font-semibold">
                      {profile.phone}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#9ca3af]">
                    INDIA
                  </span>
                </a>
              </div>

              {/* Networks & Resume (No GitHub) */}
              <div className="pt-5 border-t border-white/10">
                <div className="font-mono text-[11px] tracking-widest uppercase text-[#9ca3af] mb-3">
                  PROFILES &amp; RESUME
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-[#3b82f6]/15 border border-white/10 hover:border-[#3b82f6]/40 font-mono text-xs text-white transition-all"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="w-4 h-4 text-[#60a5fa]" />
                      <span>LINKEDIN</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#9ca3af]" />
                  </a>

                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/30 font-mono text-xs text-white transition-all"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="w-4 h-4 text-[#d1d5db]" />
                      <span>GITHUB</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#9ca3af]" />
                  </a>

                  <a
                    href={profile.resumeUrl}
                    download="Aditya-Pathak-Resume.pdf"
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-[#8b5cf6]/15 border border-white/10 hover:border-[#8b5cf6]/40 font-mono text-xs text-white transition-all"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Download className="w-4 h-4 text-[#a78bfa]" />
                      <span>RESUME.PDF</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#9ca3af]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Conversation Form */}
            <div className="lg:col-span-7 editorial-card rounded-2xl p-6 sm:p-8">
              <div className="font-mono text-[11px] tracking-widest uppercase text-[#a78bfa] mb-5">
                START A CONVERSATION
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      aria-label="Name"
                      placeholder="Your Name"
                      value={values.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                      className={`${inputBase} ${
                        touched.name && errors.name ? "border-rose-400" : ""
                      }`}
                    />
                    {touched.name && errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-rose-400">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      aria-label="Email"
                      placeholder="Email Address"
                      value={values.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                      className={`${inputBase} ${
                        touched.email && errors.email ? "border-rose-400" : ""
                      }`}
                    />
                    {touched.email && errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-rose-400">
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    name="subject"
                    aria-label="Subject"
                    placeholder="Subject (e.g. GenAI Role / Backend Project)"
                    value={values.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    onBlur={() => handleBlur("subject")}
                    className={`${inputBase} ${
                      touched.subject && errors.subject ? "border-rose-400" : ""
                    }`}
                  />
                  {touched.subject && errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-rose-400">
                      <AlertCircle className="w-3 h-3 flex-shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <textarea
                    name="message"
                    aria-label="Message"
                    placeholder="Tell me about the opportunity or system you're building..."
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    onBlur={() => handleBlur("message")}
                    className={`${inputBase} resize-y min-h-[120px] ${
                      touched.message && errors.message ? "border-rose-400" : ""
                    }`}
                  />
                  {touched.message && errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-rose-400">
                      <AlertCircle className="w-3 h-3 flex-shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitStatus && (
                  <div
                    role="status"
                    className={`flex items-center gap-2 rounded-xl px-4 py-3 font-mono text-xs ${
                      submitStatus.type === "success"
                        ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                        : "bg-rose-500/10 border border-rose-500/30 text-rose-400"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    )}
                    <span>{submitStatus.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!isValid || submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-95 px-6 py-3.5 font-mono text-xs sm:text-sm font-semibold tracking-wider text-white transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_10px_28px_-8px_rgba(99,102,241,0.5)]"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "SENDING..." : "SEND MESSAGE"}</span>
                </button>
              </form>
            </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="pb-24 md:pb-12 pt-4 px-5 text-center border-t border-white/5">
        <p className="font-mono text-xs text-[#9ca3af]">
          &copy; {profile.copyrightYear} {profile.name} &bull; {profile.title}
        </p>
      </footer>
    </>
  );
}
