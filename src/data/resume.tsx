import { Icons } from "@/components/icons";
import { HomeIcon, Newspaper, Contact, Briefcase } from "lucide-react";

export const DATA = {
  name: "Saksham Saxena",
  initials: "sakkshm",
  url: "https://sakkshm.me",
  location: "New Delhi, IN",
  locationLink: "https://www.google.com/maps/place/new-delhi",
  description:
    "Backend & DevOps Engineer 👾 building scalable backend systems and infrastructure.",
  summary:
    "I build scalable backend systems and infrastructure with a focus on performance, reliability, and systems-level design. I like going deep into how things work: from networking and kernels to databases and distributed systems.",
  avatarUrl: "/profile.jpg",
  skills: [
    "Python",
    "Golang",
    "TypeScript",
    "JavaScript",
    "C++",
    "SQL",
    "FastAPI",
    "WebSockets",
    "REST APIs",
    "PostgreSQL",
    "Redis",
    "Vector Databases",
    "Docker",
    "Kubernetes",
    "Linux",
    "eBPF",
    "Git",
    "AWS",
    "Distributed Systems",
    "System Design",
  ],
  currentlyWorking: [
    "A sandboxed execution runtime for untrusted code (Docker, REST + WebSockets, <200ms orchestration)",
    "Writing my own database from scratch (storage engine + indexing + query layer)",
    "AI infrastructure + DevOps tooling for agentic systems",
  ],
  currentlyLearning: [
    "eBPF-based observability and networking tooling",
    "Distributed systems design",
    "Low-level performance optimization (Linux internals, networking, concurrency)",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: Newspaper, label: "Blog" },
    { href: "/projects", icon: Briefcase, label: "Projects" },
    { href: "https://dub.sh/sakkshm-resume", icon: Contact, label: "Resume" },
  ],
  contact: {
    email: "saksham.saxena404@gmail.com",
    tel: "+91 8755272005",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/sakkshm",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/sakkshm",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/sakkshm",
        icon: Icons.x,
        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:saksham.saxena404@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Blueleaf AI Innovation Studio",
      href: "https://blueleaf.ai",
      badges: [],
      location: "Delhi NCR, India",
      title: "AI Engineering Intern",
      logoUrl: "/blueleaf.jpeg",
      start: "May 2026",
      end: "Jul 2026",
      description:
        "Designed a modular agentic OS layer and decoupled knowledge graphs to orchestrate enterprise workflows. Optimized multi-agent runtimes and retrieval pipelines by implementing context pruning to minimize token usage. Built isolated, secure microservices using MLOps workflows to enforce strict compliance boundaries.",
    },
    {
      company: "FOSSCU-K",
      href: "https://github.com/FOSSCU-KIET",
      badges: [],
      location: "Remote / KIET, India",
      title: "Open Source Contributor",
      logoUrl: "/foss.jpeg",
      start: "Oct 2024",
      end: "Present",
      description:
        "Contributed to multiple open-source projects by fixing bugs, adding features, and improving documentation. Led sessions on FOSS tools and Git best practices for new developers.",
    }
  ],

  education: [
    {
      school: "KIET Group of Institutions",
      href: "https://kiet.edu",
      degree: "Bachelor of Technology, Information Technology",
      logoUrl: "/kiet.jpeg",
      start: "2024",
      end: "Present",
    },
  ],

  projects: [
    {
      title: "Keg",
      href: "https://github.com/sakkshm/keg",
      dates: "Nov 2026",
      active: false,
      featured: true,
      description:
        "A lightweight, embedded log-structured key-value storage engine, inspired by Bitcask.",
      technologies: ["Go", "Log-Structured Storage", "Embedded Database", "Bitcask"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/keg",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "Switchboard",
      href: "https://github.com/sakkshm/switchboard",
      dates: "Nov 2026",
      active: false,
      featured: false,
      description:
        "Graph based MCP gateway that compiles tasks into ordered tool chains without context bloat.",
      technologies: ["Python", "TypeScript", "MCP", "Graph-based", "Tool Chaining"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/switchboard",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://switchboard-bice.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "Slate",
      href: "https://github.com/sakkshm/slate",
      dates: "Jul 2026",
      active: false,
      featured: true,
      description:
        "A platform to automatically build and safely deploy websites with every Git push.",
      technologies: ["Go", "TypeScript", "Automation", "Deployment"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/slate",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://slate.sakkshm.me",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "Atlas",
      href: "https://github.com/sakkshm/atlas-ai",
      dates: "Jul 2026",
      active: true,
      featured: true,
      description:
        "A multimodal AI assistant that turns natural voice and text into reliable execution across your Workspace.",
      technologies: ["Python", "TypeScript", "Multimodal AI", "Voice", "Workspace Execution"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/atlas-ai",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://atlas.sakkshm.me",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "KubeEdge LLM",
      href: "https://github.com/sakkshm/kubeedge-llm",
      dates: "May 2026",
      active: false,
      featured: false,
      description:
        "Edge-native AI infrastructure for deploying, managing, and benchmarking small-parameter LLMs on KubeEdge nodes.",
      technologies: ["Python", "KubeEdge", "Edge AI", "LLM Infrastructure", "Benchmarking"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/kubeedge-llm",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "Bastion",
      href: "https://github.com/sakkshm/bastion",
      dates: "Apr 2026",
      active: true,
      featured: true,
      description:
        "A sandboxed execution environment for AI agents to run untrusted code and manage files.",
      technologies: ["Go", "Python", "Sandboxing", "AI Agents", "File Management"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/bastion",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "SunoHQ",
      href: "https://github.com/sakkshm/sunoHQ",
      dates: "Feb 2026",
      active: true,
      featured: false,
      description: "No-code voice agent platform for Indian businesses",
      technologies: ["TypeScript", "Python", "Voice Agents", "No-Code"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/sunoHQ",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://sunohq.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "Spectra",
      href: "https://github.com/sakkshm/spectra",
      dates: "Jan 2026",
      active: false,
      featured: true,
      description: "A fast music recognition engine powered by audio fingerprinting.",
      technologies: ["Python", "TypeScript", "Audio Fingerprinting", "Music Recognition"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/spectra",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://spectra.sakkshm.me",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "Kache",
      href: "https://github.com/sakkshm/kache",
      dates: "Dec 2025 - Jan 2026",
      active: false,
      featured: true,
      description: "A minimal Redis like in memory key-value store.",
      technologies: ["C++", "Redis-like", "In-Memory", "Key-Value Store"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/kache",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "Aether",
      href: "https://github.com/sakkshm/aether",
      dates: "Nov 2025",
      active: false,
      featured: false,
      description:
        "A unified, privacy first memory layer for LLMs to maintain and share context across chats.",
      technologies: ["TypeScript", "LLM Memory", "Privacy", "Context Sharing"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/aether",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "json-parse",
      href: "https://github.com/sakkshm/json-parse",
      dates: "Oct 2025",
      active: false,
      featured: false,
      description: "Small and lightweight library for JSON parsing & serialization in C++",
      technologies: ["C++", "C", "JSON", "Parsing", "Serialization"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/json-parse",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "TweetMap",
      href: "https://github.com/sakkshm/tweetmap",
      dates: "Oct 2025",
      active: false,
      featured: false,
      description: "Generate Github like heatmaps for Twitter/X activity",
      technologies: ["Python", "TypeScript", "Twitter/X", "Heatmaps", "Data Visualization"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/tweetmap",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://tweetmap.sakkshm.me",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "TypeClash",
      href: "https://github.com/sakkshm/typeclash",
      dates: "Sep 2025",
      active: true,
      featured: false,
      description:
        "A real-time multiplayer typing game built with Next.js, WebSockets and Express",
      technologies: ["TypeScript", "Next.js", "WebSockets", "Express"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/typeclash",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "Fraktal",
      href: "https://github.com/fraktal-app/fraktal",
      dates: "Jun 2025 - Jul 2025",
      active: false,
      featured: false,
      description:
        "No-code automation on-chain. Build powerful workflows on the Internet Computer.",
      technologies: ["TypeScript", "JavaScript", "No-Code", "On-Chain", "Internet Computer"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/fraktal-app/fraktal",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "Kreon Labs",
      href: "https://github.com/sakkshm/kreon-labs",
      dates: "Jun 2025",
      active: false,
      featured: false,
      description:
        "Decentralised IP Provenenace & Infringement Detection using C2PA, Watermarking, and Story Protocol.",
      technologies: ["TypeScript", "Python", "C2PA", "Watermarking", "Story Protocol", "IP Provenance"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/kreon-labs",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://kreon.onrender.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
    },
    {
      title: "TinyRayTracer",
      href: "https://github.com/sakkshm/tinyraytracer",
      dates: "Jun 2025",
      active: false,
      featured: false,
      description: "A minimal ray tracer in C++ built from scratch",
      technologies: ["C++", "Ray Tracing", "Computer Graphics"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/sakkshm/tinyraytracer",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
    },
  ],

  hackathons: [
    {
      title: "Surreal World Asset Builathon",
      dates: "June 2025",
      location: "Online",
      description:
        "Built a decentralized IP provenance & infringement detection using C2PA, watermarking, and Story Protocol to verify on-chain authenticity — Winner (1st place out of 200+ teams).",
      win: "Winner",
      links: [],
    },
    {
      title: "Agents of the Permaweb",
      dates: "Aug 2025",
      location: "Online",
      description:
        "Built a decentralized automation layer connecting Web2 APIs to the Permaweb — Finalist (Top 6 out of 100 teams).",
      win: "Finalist",
      links: [],
    },
    {
      title: "World Computer Hacker League (ICP)",
      dates: "Sept 2025",
      location: "Online",
      description:
        "Developed Fraktal — a Zapier-like automation platform for Web3 using Azle & ICP — Finalist (Asia-level selection).",
      win: "Finalist",
      links: [],
    },
    {
      title: "PSB FinShield Hackathon, IIT Hyderabad",
      dates: "Sept 2025",
      location: "IIT Hyderabad",
      description:
        "Built a graph-based fraud detection and adaptive risk scoring engine for real-time authentication — Finalist (Top 75 out of 2000+ teams).",
      win: "Finalist",
      links: [],
    },
  ],


};
