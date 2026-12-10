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

export interface AchievementItem {
  text: string;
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
    linkedinUrl: "https://www.linkedin.com/in/aditya-pathak-72753910a/",
    githubUrl: "https://github.com/AdityaPathak07",
    resumeUrl: "/api/resume",
    currentFocus: {
      label: "CURRENTLY",
      title: "M.Tech GenAI @ IIT Jammu · Building Agentic AI Systems",
      stack: ["LangGraph", "MCP", "FastAPI", "Pinecone", "Python", "AWS"],
    },
    copyrightYear: 2026,
  },

  about: {
    summary:
      "Software Engineer transitioning into AI/ML engineering, with nearly 3 years of web development experience and hands-on work building LLM chatbots and RAG pipelines for client websites. Independent projects in multi-agent systems and multimodal RAG using LangGraph, LangChain, MCP, FastAPI, Pinecone, and pgvector, with a focus on guardrails and human-in-the-loop control. Currently pursuing M.Tech in Generative AI & Data Science at IIT Jammu.",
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
          "Delivering production WordPress and WooCommerce platforms, custom React/Gutenberg integrations, secure REST APIs, FastAPI services, and measurable Core Web Vitals improvements.",
      },
    ],
    metrics: [
      { value: "3+", label: "YEARS EXPERIENCE" },
      { value: "20/20", label: "BLOCKED UNSAFE REQUESTS" },
      { value: "100%", label: "HITL REVIEW COVERAGE" },
      { value: "25", label: "RAG BENCHMARK QUESTIONS" },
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
        "Automates personalized travel planning by generating itineraries, optimizing budgets, incorporating preferences, and keeping final itineraries under Human-in-the-Loop review.",
      highlights: [
        "Architected a multi-agent travel planning system using LangGraph and MCP, orchestrating specialized sub-agents (itinerary, booking, and budget) via a Supervisor-based workflow.",
        "Identified the slowest agent step and highest token-cost calls through LangSmith traces, then reduced average plan latency from 31 seconds to 20 seconds by parallelizing tool calls.",
        "Blocked 20 of 20 invalid, off-topic, and prompt-injection requests from reaching the agents, and kept 100% of itineraries under user review before finalization through input guardrails and stateful HITL approval gates.",
        "Implemented persistent, resumable workflows with LangGraph's PostgreSQL checkpointer so conversation and agent state survive restarts and HITL approval pauses, plus end-to-end LangSmith tracing.",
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
        "Multimodal PDF Q&A chatbot that answers questions with page-level citations and inline charts by combining extracted text, markdown tables, and vision-summarized charts.",
      highlights: [
        "Extracted text, markdown tables, and vision-summarized charts with PyMuPDF, embedded content with all-MiniLM-L6-v2, and indexed it in Pinecone for Groq-powered Streamlit Q&A.",
        "Raised MRR@3 from 0.873 to 0.933 and Top-3 page hit rate from 96% to 100% on a 25-question, 4-PDF benchmark using BM25 + dense hybrid search with Reciprocal Rank Fusion.",
        "Audited answer quality with an LLM-as-judge, measuring 92% groundedness and 100% accuracy on the same test set.",
        "Eliminated repeat vision-model and embedding API calls on re-uploaded PDFs by isolating each document in a SHA-256 namespace and skipping already-indexed files.",
        "Enforced context-only answering with page-level citations and small-talk routing, so greetings bypass retrieval and unsupported questions are not answered from guesses.",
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
    {
      id: "ai-voice-coding-assistant",
      index: "03",
      category: "Voice AI · Agentic Coding",
      title: "AI Voice Coding Assistant",
      subtitle: "CONVERSATIONAL CODEBASE ASSISTANT",
      summary:
        "Voice-controlled coding assistant that generates code, explains project context, and writes files safely through natural conversation.",
      highlights: [
        "Engineered a streaming voice pipeline from speech recognition through Gemini to OpenAI TTS, reducing response latency from 25.5 seconds to 2.4 seconds by speaking sentence-sized chunks while the model generated text.",
        "Designed a stateful LangGraph workflow using StateGraph, ToolNode, and checkpointing, with tools to create files and read project files so the assistant can explain the codebase.",
        "Added Human-in-the-Loop approval via LangGraph interrupts before file writes or overwrites, plus path validation that blocks absolute paths and traversal to sandbox writes.",
      ],
      tags: [
        "Gemini",
        "OpenAI TTS",
        "LangGraph",
        "StateGraph",
        "Tool Calling",
        "HITL",
      ],
      architectureNote:
        "Speech Recognition -> Gemini + LangGraph -> ToolNode -> HITL Approval -> Path Validation -> Safe File Tools",
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: "vsplash",
      role: "WordPress Integrator (AI Integration)",
      company: "Vsplash",
      period: "11/2024 – 10/2026",
      badge: "AI INTEGRATION",
      bullets: [
        "Built and deployed an AI chatbot for e-commerce clients using the OpenAI API, integrated into WordPress/WooCommerce through a custom plugin with secure REST endpoints, with the supporting backend hosted on AWS EC2.",
        "Implemented a RAG pipeline with OpenAI embeddings and PostgreSQL (pgvector) that indexed WooCommerce products and support content and stayed in sync via WordPress hooks, so the chatbot answered from client data and reduced repetitive support queries.",
        "Configured AWS IAM least-privilege roles to manage API and database access securely without hardcoding credentials in the WordPress codebase.",
      ],
      tags: [
        "WordPress",
        "WooCommerce",
        "React",
        "Gutenberg Blocks",
        "OpenAI",
        "RAG",
        "pgvector",
        "Core Web Vitals",
        "Figma",
      ],
    },
    {
      id: "turnonweb",
      role: "WordPress Developer & SEO Expert, LLM Integration",
      company: "TurnOnWeb Solutions",
      period: "03/2024 – 11/2024",
      badge: "LLM INTEGRATION & SEO",
      bullets: [
        "Developed domain-specific conversational assistants for a healthcare clinic and a restaurant, handling appointment, menu, hours, and reservation queries directly on the client website.",
        "Designed system prompts and guardrails per chatbot: the clinic assistant answered only from approved content and never gave medical advice.",
        "Used Google Analytics and Search Console data to find high-intent keywords and underperforming pages, then improved on-page SEO, schema markup, and Core Web Vitals for client sites.",
      ],
      tags: ["WordPress", "OpenAI", "REST APIs", "Chatbots", "Guardrails", "Technical SEO"],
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

  achievements: [
    {
      text: "Ranked #1 in operational efficiency out of a 70-member team, earning performance incentives and company recognition awards.",
    },
    {
      text: "Recognized in positive client reviews across Google and other platforms for exceptional service and work quality.",
    },
  ] satisfies AchievementItem[],

  skillCategories: [
    {
      code: "SK-01",
      title: "LLMs & APIs",
      description: "Frontier commercial and open-weight model integrations.",
      items: [
        "OpenAI API",
        "Anthropic Claude",
        "Google Gemini",
        "LLM Integration",
        "Function Calling",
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
        "Qdrant",
        "Redis",
        "PostgreSQL (pgvector)",
        "Neo4j",
      ],
    },
    {
      code: "SK-05",
      title: "Machine Learning & NLP",
      description: "Classical ML, deep learning, neural networks, and NLP.",
      items: [
        "Supervised & Unsupervised Learning",
        "Classification, Regression & Clustering",
        "Feature Engineering & Data Preprocessing",
        "Scikit-learn, NumPy & Pandas",
        "PyTorch & TensorFlow",
        "Neural Networks",
        "Natural Language Processing (NLP)",
        "Transformers",
        "Fine-Tuning",
        "Hugging Face",
      ],
    },
    {
      code: "SK-06",
      title: "Backend & Infrastructure",
      description: "Production APIs, containerization, and cloud deployment.",
      items: [
        "Python & PHP",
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
