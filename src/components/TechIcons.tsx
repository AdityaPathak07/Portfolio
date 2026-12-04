import React from "react";
import type { SkillOrbitItem } from "@/data/portfolio";

export function TechIcon({
  iconKey,
  className = "w-7 h-7",
}: {
  iconKey: SkillOrbitItem["iconKey"];
  className?: string;
}) {
  switch (iconKey) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3 6.6 3 11s2.7 4.2 2.7 4.2h1.6v-2.1s-.1-2.7 2.7-2.7h4.6s2.6 0 2.6-2.5V4.8s.4-2.3-5.3-2.3zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" fill="#3776AB" />
          <path d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s3.1.4 3.1-4-2.7-4.2-2.7-4.2h-1.6v2.1s.1 2.7-2.7 2.7H9.4s-2.6 0-2.6 2.5v3.1s-.4 2.3 5.3 2.3zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" fill="#FFD43B" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="10" fill="#05998B" />
          <path d="M13.2 5.5L7.5 13h4.2l-1 5.5L16.5 11h-4.2l.9-5.5z" fill="#FFFFFF" />
        </svg>
      );
    case "langgraph":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="6" cy="7" r="2.6" fill="#60A5FA" />
          <circle cx="18" cy="7" r="2.6" fill="#A78BFA" />
          <circle cx="12" cy="18" r="2.6" fill="#3B82F6" />
          <path d="M8.3 8.2L15.7 7M7.4 9.2L10.7 15.8M16.6 9.2L13.3 15.8" stroke="#E5E7EB" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "langchain":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#1C3C3C" stroke="#34D399" strokeWidth="1.4" />
          <path d="M8 14.5a3 3 0 0 1 0-4.2l2-2a3 3 0 0 1 4.2 4.2l-.8.8M16 9.5a3 3 0 0 1 0 4.2l-2 2a3 3 0 0 1-4.2-4.2l.8-.8" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#E5E7EB" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="12" cy="12" r="4.2" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21" stroke="#E5E7EB" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "claude":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#2A1F1A" stroke="#D97757" strokeWidth="1.4" />
          <path d="M12 6.5v11M6.5 12h11M8.2 8.2l7.6 7.6M15.8 8.2l-7.6 7.6" stroke="#D97757" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <defs>
            <linearGradient id="gemGrad" x1="0" y1="0" x2="24" y2="24">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <path d="M12 2c1.2 5.4 4.6 8.8 10 10-5.4 1.2-8.8 4.6-10 10-1.2-5.4-4.6-8.8-10-10 5.4-1.2 8.8-4.6 10-10z" fill="url(#gemGrad)" />
        </svg>
      );
    case "pinecone":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3l6.5 5.2-2.4 7.8H7.9L5.5 8.2 12 3z" stroke="#60A5FA" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M12 3v18M5.5 8.2L16.1 16M18.5 8.2L7.9 16" stroke="#A78BFA" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "qdrant":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="#F43F5E" strokeWidth="1.7" fill="rgba(244,63,94,0.14)" />
          <circle cx="12" cy="12" r="3" fill="#F43F5E" />
        </svg>
      );
    case "redis":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 4l8 3.5-8 3.5-8-3.5L12 4z" fill="#EF4444" />
          <path d="M4 12l8 3.5 8-3.5M4 16.5L12 20l8-3.5" stroke="#F87171" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" stroke="#3B82F6" strokeWidth="1.5" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M3 13.5h15.5c1.5 0 2.7-.8 3.2-2-.9-.5-2-.4-2.8.1.3-1-.1-2.1-.9-2.8-.8.8-1.1 1.8-.9 2.7H15V9h-3v2.5H9V9H6v4.5H3z" fill="#2496ED" />
          <rect x="6" y="6" width="2.4" height="2.4" fill="#38BDF8" />
          <rect x="9" y="6" width="2.4" height="2.4" fill="#38BDF8" />
          <rect x="12" y="6" width="2.4" height="2.4" fill="#38BDF8" />
          <path d="M3 14.5c.6 3.2 3.6 5.5 8.5 5.5 5.2 0 8.5-2.7 9.5-6.5H3z" fill="#0EA5E9" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6.5 13.5l2-6h1.6l2 6h-1.4l-.4-1.3H8.3l-.4 1.3H6.5zm2.2-2.5h1.2l-.6-2-.6 2z" fill="#E5E7EB" />
          <path d="M13 7.5h1.4l.8 4.1 1-4.1h1.3l-1.6 6h-1.5l-.8-3.8-.9 3.8h-1.4l1.7-6z" fill="#E5E7EB" />
          <path d="M4.5 16.5c4.5 2.7 10.5 2.7 15 0" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18 15.6l1.9.7-.6 1.9" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(120 12 12)" />
        </svg>
      );
    case "streamlit":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 4l9 5.5-9 5.5-9-5.5L12 4z" fill="#FF4B4B" />
          <path d="M3 14.5L12 20l9-5.5" stroke="#FF7F7F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "wordpress":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M6.2 9.5l3.2 8.2 2.4-6.4 2.4 6.4 3-8.2" stroke="#E5E7EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
