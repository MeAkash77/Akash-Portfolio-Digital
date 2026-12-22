import { type Transition } from "motion/react";
import { type Project } from "@/types/portfolio-types";

export const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "Symptom Sync",
    category: "AI Health Management · India",
    description:
      "An AI-powered full-stack health management platform that helps users manage medications, appointments, symptoms, and medical records with intelligent reminders, real-time synchronization, interactive analytics, and an AI-powered health assistant.",
    subDescription: [
      "Developed a comprehensive health dashboard to track medications, appointments, symptoms, mood, and health records.",
      "Integrated an AI-powered chatbot with agentic workflows for symptom analysis, health insights, and managing reminders through natural language.",
      "Implemented secure authentication, PostgreSQL database management, and real-time synchronization using Supabase.",
      "Built interactive health analytics, calendar management, medication reminders, QR/barcode scanning, and document management with responsive UI and dark mode.",
    ],
    href: "https://symptom-sync-full-stack-ai-health-m.vercel.app/",
    github:
      "https://github.com/MeAkash77/SymptomSync-Full-stack-AI-Health-Management-Web-App",
    logo: "",
    image: "/projects/symp.png",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "Supabase", path: "/assets/logos/supabase.svg" },
      { id: 5, name: "PostgreSQL", path: "/assets/logos/postgresql.svg" },
      { id: 6, name: "Agentic AI", path: "/assets/logos/python.svg" },
      { id: 7, name: "LangGraph", path: "/assets/logos/python.svg" },
      { id: 8, name: "Google AI", path: "/assets/logos/javascript.svg" },
      { id: 9, name: "Framer Motion", path: "/assets/logos/javascript.svg" },
    ],
  },

  {
    id: 2,
    title: "TeamDesk",
    category: "SaaS · Workflow Management",
    description:
      "A multi-tenant internal workflow and request management platform that helps organizations streamline team operations, manage service requests, automate approval workflows, and collaborate through a centralized workspace.",
    subDescription: [
      "Built a multi-tenant workspace architecture enabling multiple organizations to manage their internal operations independently.",
      "Implemented request management workflows with status tracking, task assignments, approvals, and centralized team collaboration.",
      "Developed role-based access control and organization-level user management for secure access and permissions.",
      "Designed an interactive dashboard for monitoring requests, tracking workflow progress, and improving operational visibility.",
    ],
    href: "https://team-desk-multi-tenant-internal-wor-sand.vercel.app/",
    github:
      "https://github.com/MeAkash77/TeamDesk-Multi-Tenant-Internal-Workflow-Request-Management-Platform",
    logo: "",
    image: "/projects/nexe.png",
    accent: "from-royal/40 to-lavender/10",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "PostgreSQL", path: "/assets/logos/postgresql.svg" },
      { id: 5, name: "Multi-Tenancy", path: "/assets/logos/javascript.svg" },
      { id: 6, name: "REST APIs", path: "/assets/logos/javascript.svg" },
      { id: 7, name: "Authentication", path: "/assets/logos/javascript.svg" },
    ],
  },

  {
    id: 3,
    title: "phish-guard",
    category: "Cyber Security",
    description:
      "Developed a multi-layered phishing detection system combining rule-based analysis, Random Forest machine learning, and consensus-based threat classification.",
    subDescription: [
      "Developed a multi-layered phishing detection system combining rule-based analysis, Random Forest machine learning, and consensus-based threat classification.",
      "Integrated OpenPhish, PhishTank, and URLHaus threat intelligence feeds for identifying malicious URLs and known phishing infrastructure.",
      "Implemented brand spoof detection, homoglyph analysis, URL inspection, and domain intelligence using RDAP and WHOIS lookups.",
      "Built an interactive security analytics dashboard with QR code scanning, scan history, explainable threat scores, and PDF, JSON, and TXT forensic reports.",
    ],
    href: "https://phish-guard-layered-phishing-detect.vercel.app/",
    logo: "",
    image: "",
    accent: "from-fuchsia/40 to-royal/10",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Stripe", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "REST APIs", path: "/assets/logos/javascript.svg" },
    ],
  },

  {
    id: 4,
    title: "TurbineMind",
    category: "Industrial AI · Predictive Maintenance",
    description:
      "An AI-powered industrial predictive maintenance and digital twin platform that helps monitor turbine health, analyze equipment performance, detect potential failures, and support data-driven maintenance decisions using machine learning and real-time industrial insights.",
    subDescription: [
      "Developed an AI-driven predictive maintenance platform to monitor industrial turbine performance and identify potential equipment failures.",
      "Integrated machine learning-based anomaly detection and predictive analytics to identify abnormal operating conditions and maintenance risks.",
      "Built an interactive digital twin dashboard for visualizing equipment health, operational parameters, performance metrics, and system status.",
      "Designed real-time monitoring and analytics interfaces with equipment health indicators, maintenance insights, and data-driven decision support.",
    ],
    href: "https://turbine-mind-ai-industrial-predicti.vercel.app/",
    github:
      "https://github.com/MeAkash77/TurbineMind-AI-Industrial-Predictive-Maintenance-Digital-Twin-Platform",
    logo: "",
    image: "",
    accent: "from-sand/40 to-coral/10",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 3, name: "Python", path: "/assets/logos/python.svg" },
      { id: 4, name: "FastAPI", path: "/assets/logos/fastapi.svg" },
      { id: 5, name: "Machine Learning", path: "/assets/logos/python.svg" },
      { id: 6, name: "Digital Twin", path: "/assets/logos/javascript.svg" },
      { id: 7, name: "Predictive Analytics", path: "/assets/logos/python.svg" },
      { id: 8, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },

  {
    id: 5,
    title: "AptiView",
    category: "AI · Interview & Recruitment",
    description:
      "An AI-powered interview preparation and assessment platform designed to help candidates practice interviews, improve communication skills, and receive intelligent feedback through automated interview experiences.",
    subDescription: [
      "Developed an AI-powered interview platform that provides structured interview preparation and interactive assessment experiences.",
      "Integrated AI-driven interview evaluation to analyze candidate responses and generate personalized feedback.",
      "Designed an intuitive dashboard to manage interview sessions, track performance, and review assessment results.",
      "Built a responsive user interface focused on improving interview preparation through intelligent automation and actionable insights.",
    ],
    href: "https://aptiview-pi.vercel.app/",
    github:
      "https://github.com/MeAkash77/Aptiview-AI-Powered-Interview-Platform",
    logo: "",
    image: "",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "Artificial Intelligence", path: "/assets/logos/python.svg" },
      { id: 5, name: "LLMs", path: "/assets/logos/javascript.svg" },
      { id: 6, name: "REST APIs", path: "/assets/logos/javascript.svg" },
    ],
  },

  {
    id: 6,
    title: "TrustFlow",
    category: "FinTech · AI · Digital Identity",
    description:
      "An AI-powered digital trust and compliance platform designed to streamline e-KYC verification, secure digital identity management, payment workflows, and regulatory compliance through intelligent automation.",
    subDescription: [
      "Developed an AI-powered digital identity and e-KYC verification platform to streamline customer onboarding and identity validation.",
      "Designed secure payment workflows with transaction monitoring and digital trust management capabilities.",
      "Implemented compliance-focused workflows to support verification, risk assessment, and customer data management.",
      "Built an intuitive dashboard for managing identity verification, monitoring transactions, and tracking compliance activities.",
    ],
    href: "https://trust-flow-ai-ai-powered-digital-tr-orcin.vercel.app/",
    github:
      "https://github.com/MeAkash77/TrustFlow-AI-AI-Powered-Digital-Trust-e-KYC-Payment-Compliance-Platform",
    logo: "",
    image: "",
    accent: "from-lavender/40 to-sand/10",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "AI / ML", path: "/assets/logos/python.svg" },
      { id: 5, name: "e-KYC", path: "/assets/logos/javascript.svg" },
      { id: 6, name: "Payment Integration", path: "/assets/logos/javascript.svg" },
      { id: 7, name: "REST APIs", path: "/assets/logos/javascript.svg" },
    ],
  },
];

export const TILT_SPRING: Transition = {
  stiffness: 200,
  damping: 18,
};

export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};

export const TRACK_SPRING: Transition = {
  stiffness: 60,
  damping: 20,
};

export const PREVIEW_WINDOW = 1;