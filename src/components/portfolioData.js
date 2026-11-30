import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiMui,
  SiPython,
  SiDjango,
  SiFlask,
  SiNodedotjs,
  SiExpress,
  SiMysql,
 
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiLangchain,
} from "react-icons/si";

import {
  FaCode,
  FaDatabase,
  FaCloud,
  FaRobot,
  FaTools,
  FaMobileAlt,
} from "react-icons/fa";

export const navItems = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "GenAI",
  "Contact",
];
import { FaAws } from "react-icons/fa";
export const techs = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Python", icon: SiPython },
  { name: "Django", icon: SiDjango },
  { name: "AWS", icon: FaAws },
  { name: "Docker", icon: SiDocker },
  { name: "LangGraph", icon: FaRobot },
  { name: "LangChain", icon: SiLangchain },
  { name: "OpenAI", icon: FaRobot },
  { name: "LLM Integration", icon: FaRobot },
  { name: "RAG Development", icon: FaRobot },
  { name: "Embeddings", icon: FaDatabase },
  { name: "Vector Databases (ChromaDB)", icon: FaDatabase },
  { name: "Vector Search", icon: FaDatabase },
  { name: "Retrieval Optimization", icon: FaDatabase },
  { name: "Prompt Engineering", icon: FaRobot },
  { name: "Tool Calling", icon: FaTools },
  { name: "Evaluation", icon: FaTools },
];

export const skills = [
  {
    title: "Frontend",
    icon: FaCode,
    items: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React Native", icon: FaMobileAlt },
      { name: "Material UI", icon: SiMui },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend",
    icon: FaDatabase,
    items: [
      { name: "Python", icon: SiPython },
      { name: "Django", icon: SiDjango },
      { name: "Flask", icon: SiFlask },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: FaCloud,
    items: [
      { name: "MySQL", icon: SiMysql },
      { name: "AWS EC2", icon: FaAws },
      { name: "AWS RDS", icon: FaAws },
      { name: "AWS S3", icon: FaAws },
      { name: "Docker", icon: SiDocker },
    ],
  },
  {
    title: "GenAI / RAG",
    icon: FaRobot,
    items: [
      { name: "LangGraph", icon: FaRobot },
      { name: "LangChain", icon: SiLangchain },
      { name: "OpenAI", icon: FaRobot },
      { name: "LLM Integration", icon: FaRobot },
      { name: "RAG Development", icon: FaRobot },
      { name: "Embeddings", icon: FaDatabase },
      { name: "Vector Databases (ChromaDB)", icon: FaDatabase },
      { name: "Vector Search", icon: FaDatabase },
      { name: "Retrieval Optimization", icon: FaDatabase },
      { name: "Prompt Engineering", icon: FaRobot },
      { name: "Tool Calling", icon: FaTools },
      { name: "Evaluation", icon: FaTools },
    ],
  },
  {
    title: "Tools",
    icon: FaTools,
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
    ],
  },
];

export const projects = [
  {
    title: "Healthcare Document Intelligence Agent",
    category: "AI-Powered Healthcare",
    desc: "Automates medical document classification, information extraction, and verification with a LangGraph agent, structured LLM outputs, and ChromaDB conversational search.",
    details: [
      "A LangGraph workflow coordinates custom tools for document extraction, classification, validation, and contextual retrieval.",
      "Pydantic structured outputs help keep extracted document metadata and medical information consistent for downstream processing.",
      "FastAPI and MySQL support document lifecycle tracking, while ChromaDB powers vector retrieval and conversational search.",
      "Documents are stored in AWS S3, with automated deployment workflows through GitHub Actions.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "OpenAI", "RAG", "ChromaDB", "MySQL", "AWS S3", "GitHub Actions"],
    color: "from-purple-500 to-cyan-400",
  },
  {
    title: "Document Digitization Portal",
    category: "Document Management",
    desc: "Built a document upload and retrieval platform that enabled 100% digital recordkeeping, cut retrieval time by 70%, and improved processing efficiency by 25%.",
    details: [
      "Replaced paper-based records with a digital document upload and retrieval workflow.",
      "Optimized backend architecture and database queries to make records faster to find.",
      "The system achieved 100% digital recordkeeping, reduced retrieval time by 70%, and improved processing efficiency by 25%.",
    ],
    stack: ["React.js", "FastAPI", "MySQL", "AWS"],
    color: "from-blue-400 to-indigo-500",
  },
  {
    title: "Asset Management System",
    category: "Enterprise Application",
    desc: "Created a digital asset tracking system with secure CRUD APIs and three role-based permission levels; optimized lookups by 60% and deployed on AWS EC2 and RDS.",
    details: [
      "Django REST endpoints support secure asset creation, updates, retrieval, and deletion.",
      "Role-based access control separates permissions across three user levels.",
      "MySQL query optimization improved asset lookup speed by 60%, with deployment on AWS EC2 and RDS.",
    ],
    stack: ["Django", "Django ORM", "MySQL", "AWS EC2", "AWS RDS"],
    color: "from-cyan-400 to-green-400",
  },
  {
    title: "AI Resume Analyzer Agent",
    personal: true,
    image: "/projects/ai-resume-analyzer.png",
    category: "AI-Powered Recruitment",
    desc: "Automates resume extraction, AI analysis, ATS scoring, and job description matching with a LangGraph workflow and structured LLM outputs. Generates evaluation reports with skill gap analysis and improvement recommendations.",
    details: [
      "Accepts PDF and DOCX resumes, then extracts candidate information for analysis.",
      "A LangGraph workflow coordinates resume analysis, ATS scoring, and matching against a job description using Azure OpenAI and structured outputs.",
      "The resulting report highlights matching skills, skill gaps, and practical recommendations for improving the resume.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "Azure OpenAI", "MySQL", "SQLAlchemy", "PyPDF", "python-docx", "Docker"],
    color: "from-violet-500 to-blue-500",
  },
  {
    title: "AI Currency Conversion Agent",
    personal: true,
    image: "/projects/ai-currency-conversion.png",
    category: "AI Agent",
    desc: "Converts currencies from natural language queries using a LangGraph ReAct agent, Azure AI Foundry LLM, and live exchange rate APIs, with safe calculations and conversion validation.",
    details: [
      "Users can request a conversion in natural language, such as converting an amount between two currencies.",
      "A LangGraph ReAct agent interprets the request and calls the Frankfurter exchange rate API through HTTPX.",
      "The conversion amount is calculated and validated before the assistant presents the exchange rate and result.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "Azure AI Foundry", "LangChain", "Frankfurter API", "HTTPX"],
    color: "from-emerald-400 to-teal-600",
  },
  {
    title: "LangGraph Multi-Agent Travel Planner",
    personal: true,
    image: "/projects/ai-travel-planner.png",
    category: "AI Travel Planning",
    desc: "Designed a four-agent travel planning workflow that coordinates destination discovery and hotel search in parallel, then builds a deterministic budget and day-by-day itinerary. Includes JWT-protected trip planning and interchangeable sample or live hotel providers.",
    details: [
      "The destination and hotel agents search in parallel, then pass their results into the planning workflow.",
      "A deterministic budget tool calculates the cost breakdown before the itinerary agent creates a day-by-day plan.",
      "Trip planning is protected by JWT authentication, with MySQL-backed user accounts and a public health endpoint.",
      "A hotel provider interface supports local sample data now and can be switched to a live HTTP API without changing the agents.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "Azure AI Foundry", "MySQL", "SQLAlchemy", "JWT", "HTTPX", "Docker"],
    color: "from-sky-500 to-indigo-500",
  },
];
