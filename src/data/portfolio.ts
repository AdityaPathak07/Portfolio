export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  tags: string[];
  architectureNote: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  badge: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  focus: string[];
}

export interface SkillCategory {
  code: string;
  title: string;
  description: string;
  items: string[];
}

export interface SkillOrbitItem {
  id: string;
  name: string;
  iconKey:
    | "python"
    | "fastapi"
    | "langgraph"
    | "langchain"
    | "openai"
    | "claude"
    | "gemini"
    | "pinecone"
    | "qdrant"
    | "redis"
    | "postgresql"
    | "docker"
    | "aws"
    | "react"
    | "streamlit"
    | "wordpress";
}

export const portfolioData = {
  profile: {
    firstName: "Aditya",
    lastName: "Pathak",
    name: "Aditya Pathak",
    initials: "AP",
    title: "Software Engineer · GenAI & Agentic Systems",
    greetingPrefix: "SOFTWARE ENGINEER · GENAI & BACKEND",
    headline:
      "I engineer scalable backend APIs, RAG pipelines, and multi-agent AI systems.",
    email: "adityaamaniphone@gmail.com",
    phone: "+91-8959379149",
    location: "India • Remote / On-site",
    availability: "Available for work",
    linkedinUrl: "https://www.linkedin.com/in/aditya-pathak",
    resumeUrl: "/api/resume",
    currentFocus: {
      label: "CURRENTLY",
      title: "WordPress Developer @ Vsplash · M.Tech GenAI @ IIT Jammu",
      stack: ["LangGraph", "MCP", "FastAPI", "Pinecone", "Python", "AWS"],
    },
    copyrightYear: 2026,
  },

  about: {
    summary:
      "Software Engineer with 3+ years of experience building scalable production applications, backend APIs, and integrations. Skilled in developing LLM applications, agentic workflows, RAG pipelines, and NLP solutions using Python, LangGraph, LangChain, FastAPI, vector databases, Docker, and cloud LLM APIs.",
    pillars: [
      {
        code: "PILLAR 01",
        title: "Agentic AI & Multimodal RAG",
        description:
          "Orchestrating Supervisor multi-agent workflows with LangGraph, MCP & A2A tool protocols, input guardrails, Human-in-the-Loop gates, and hybrid Pinecone retrieval.",
      },
      {
        code: "PILLAR 02",
        title: "Production Web & Backend APIs",
        description:
          "Shipping 100+ production web applications, modular React components, FastAPI microservices, and external REST integrations tuned for Core Web Vitals and organic growth.",
      },
    ],
    metrics: [
      { value: "3+", label: "YEARS EXPERIENCE" },
      { value: "100+", label: "PRODUCTION APPS" },
      { value: "+40%", label: "ORGANIC TRAFFIC LIFT" },
      { value: "15+", label: "API INTEGRATIONS" },
    ],
  },

  projects: [
    {
      id: "tripbuddy-ai",
      index: "01",
      category: "Agentic AI · Orchestration",
      title: "TripBuddy AI",
      subtitle: "MULTI-AGENT TRAVEL PLANNING SYSTEM",
      summary:
        "Supervisor-driven multi-agent travel planner built with LangGraph, FastAPI, and custom MCP servers with stateful Human-in-the-Loop approval.",
      highlights: [
        "Architected a multi-agent travel planning system using LangGraph and MCP, orchestrating specialized sub-agents (itinerary, booking, and budget) via a Supervisor-based workflow.",
        "Implemented input guardrails for prompt/request validation and stateful Human-in-the-Loop (HITL) approval gates to pause execution for user review before finalizing itineraries.",
        "Built a FastAPI backend integrated with custom MCP servers and client helpers to standardize external API tool-calling, state persistence, and inter-agent communication.",
      ],
      tags: [
        "LangGraph",
        "MCP",
        "FastAPI",
        "Python",
        "HITL",
        "Supervisor Workflow",
      ],
      architectureNote:
        "Supervisor Router -> Guardrails -> Itinerary / Booking / Budget Sub-Agents -> HITL Pause -> FastAPI + MCP Tool Layer",
    },
    {
      id: "multimodal-pdf-chatbot",
      index: "02",
      category: "Multimodal RAG · Document AI",
      title: "Multimodal PDF Chatbot",
      subtitle: "RAG-BASED DOCUMENT INTELLIGENCE",
      summary:
        "End-to-end multimodal document Q&A pipeline extracting embedded tables, charts, and images alongside text for source-cited hybrid retrieval.",
      highlights: [
        "Built an end-to-end Multimodal RAG system using PyMuPDF and Text LLM / Vision LLM to extract and summarize embedded tables, charts, and images alongside text.",
        "Indexed multimodal embeddings in Pinecone with hybrid retrieval, delivering context-aware, source-cited answers via a Streamlit interface.",
      ],
      tags: [
        "Multimodal RAG",
        "PyMuPDF",
        "Vision LLM",
        "Pinecone",
        "Hybrid Retrieval",
        "Streamlit",
      ],
      architectureNote:
        "PyMuPDF Parser -> Text + Vision LLM Summarizer -> Pinecone Hybrid Index -> Re-Ranked Context -> Source-Cited Streamlit UI",
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: "vsplash",
      role: "WordPress Developer",
      company: "Vsplash",
      period: "11/2024 – Present",
      badge: "CURRENT ROLE",
      bullets: [
        "Engineered 100+ production WordPress and WooCommerce web applications from Figma designs, optimizing performance and Core Web Vitals to drive up to 40% organic traffic growth.",
        "Built and extended modular React front-end components and custom Gutenberg blocks, delivering responsive, scalable UI experiences across client deployments.",
      ],
      tags: [
        "WordPress",
        "WooCommerce",
        "React",
        "Gutenberg Blocks",
        "Core Web Vitals",
        "Figma",
      ],
    },
    {
      id: "turnonweb",
      role: "WordPress Developer and SEO Expert",
      company: "TurnOnWeb Solutions",
      period: "03/2024 – 11/2024",
      badge: "PRODUCTION & SEO",
      bullets: [
        "Integrated WooCommerce and external REST APIs across 15+ client platforms.",
        "Executed technical SEO and on-page optimization strategies across 20+ client websites.",
      ],
      tags: ["WooCommerce", "REST APIs", "Technical SEO", "WordPress"],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      id: "iit-jammu",
      degree: "M.Tech – Generative AI & Data Science",
      institution: "IIT Jammu",
      period: "09/2026 – Present",
      status: "IN PROGRESS",
      focus: ["Generative AI", "Data Science", "LLM Systems", "Deep Learning"],
    },
    {
      id: "juit",
      degree: "B.Tech – Computer Science and Engineering",
      institution: "Jaypee University of Engineering and Technology",
      period: "06/2019 – 07/2023",
      status: "COMPLETED",
      focus: [
        "Computer Science",
        "Data Structures & Algorithms",
        "Databases",
        "Software Engineering",
      ],
    },
  ] satisfies EducationItem[],

  skillCategories: [
    {
      code: "SK-01",
      title: "LLMs & APIs",
      description: "Frontier commercial and open-weight model integrations.",
      items: [
        "OpenAI API",
        "Anthropic Claude",
        "Google Gemini",
        "Llama 4 (Open-Source)",
        "Qwen (Open-Source)",
      ],
    },
    {
      code: "SK-02",
      title: "GenAI & RAG",
      description: "High-precision retrieval, ranking, and context pipelines.",
      items: [
        "Retrieval-Augmented Generation (RAG)",
        "Corrective RAG",
        "Semantic & Hybrid Search",
        "Chunking Strategies",
        "Embeddings & Re-Ranking",
        "Context & Prompt Engineering",
      ],
    },
    {
      code: "SK-03",
      title: "Agentic AI & Orchestration",
      description: "Stateful multi-agent workflows and standardized tool calling.",
      items: [
        "LangGraph",
        "LangChain",
        "Multi-Agent Systems",
        "Tool Calling & Memory Management",
        "Agentic RAG",
        "MCP & A2A Protocols",
        "Human-in-the-Loop (HITL)",
      ],
    },
    {
      code: "SK-04",
      title: "Vector DB",
      description: "Low-latency semantic indexing, caching, and hybrid storage.",
      items: [
        "Pinecone",
        "Chroma",
        "FAISS",
        "Qdrant",
        "Redis",
        "PostgreSQL (pgvector)",
      ],
    },
    {
      code: "SK-05",
      title: "Cloud, Backend & Security",
      description: "Production APIs, containerization, and cloud deployment.",
      items: [
        "Python",
        "FastAPI",
        "Docker",
        "AWS (Bedrock, EC2, IAM)",
        "PostgreSQL",
        "React & Gutenberg",
      ],
    },
  ] satisfies SkillCategory[],

  skillOrbit: [
    { id: "python", name: "Python", iconKey: "python" },
    { id: "fastapi", name: "FastAPI", iconKey: "fastapi" },
    { id: "langgraph", name: "LangGraph", iconKey: "langgraph" },
    { id: "langchain", name: "LangChain", iconKey: "langchain" },
    { id: "openai", name: "OpenAI", iconKey: "openai" },
    { id: "claude", name: "Claude", iconKey: "claude" },
    { id: "gemini", name: "Gemini", iconKey: "gemini" },
    { id: "pinecone", name: "Pinecone", iconKey: "pinecone" },
    { id: "qdrant", name: "Qdrant", iconKey: "qdrant" },
    { id: "redis", name: "Redis", iconKey: "redis" },
    { id: "postgresql", name: "pgvector", iconKey: "postgresql" },
    { id: "docker", name: "Docker", iconKey: "docker" },
    { id: "aws", name: "AWS Bedrock", iconKey: "aws" },
    { id: "react", name: "React", iconKey: "react" },
    { id: "streamlit", name: "Streamlit", iconKey: "streamlit" },
    { id: "wordpress", name: "WordPress", iconKey: "wordpress" },
  ] satisfies SkillOrbitItem[],
};
