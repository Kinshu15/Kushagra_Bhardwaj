export interface Project {
  id: string;
  title: string;
  category: "AI/ML" | "Full Stack" | "Systems";
  year: string;
  description: string;
  metrics?: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  articleUrl?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    role: string;
    tagline: string;
    bio: string[];
    location: string;
    status: string;
    availability: boolean;
  };
  socialLinks: {
    label: string;
    url: string;
    icon: string;
  }[];
  skillCategories: SkillCategory[];
  projects: Project[];
  experiences: Experience[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Kushagra Bhardwaj",
    role: "Developer & AI/ML Engineer",
    tagline: "Building intelligent systems, machine learning pipelines, and robust full-stack software.",
    bio: [
      "I am an engineer working at the intersection of Machine Learning and Full-Stack Development. I specialize in designing scalable deep learning pipelines, developing generative AI systems, and building clean web applications that put models into users' hands.",
      "My focus is on efficiency and reliability: low-latency model inference, robust data pipelines, and responsive interfaces with seamless user experiences."
    ],
    location: "India",
    status: "Open to opportunities & collaborations",
    availability: true,
  },
  socialLinks: [
    {
      label: "GitHub",
      url: "https://github.com",
      icon: "github"
    },
    {
      label: "LinkedIn",
      url: "https://linkedin.com",
      icon: "linkedin"
    },
    {
      label: "X (Twitter)",
      url: "https://x.com",
      icon: "twitter"
    },
    {
      label: "Email",
      url: "mailto:kushagra@example.com",
      icon: "mail"
    }
  ],
  skillCategories: [
    {
      category: "AI & Machine Learning",
      skills: ["PyTorch", "TensorFlow", "Transformers", "LLMs & RAG", "Computer Vision", "Scikit-Learn", "Hugging Face", "LoRA / Fine-Tuning"]
    },
    {
      category: "MLOps & Backend",
      skills: ["Python", "FastAPI", "Docker", "PostgreSQL", "Vector DBs (Qdrant, Chroma)", "RESTful APIs", "Redis", "AWS / Cloud"]
    },
    {
      category: "Full Stack & Engineering",
      skills: ["TypeScript", "Next.js", "React", "Node.js", "Tailwind / CSS", "Git / GitHub Actions", "Linux"]
    }
  ],
  projects: [
    {
      id: "cinevault",
      title: "cineVault — Cross-Platform Movie & TV Tracker",
      category: "Full Stack",
      year: "2026",
      description: "Cross-platform movie and TV tracking app powered by TMDB metadata, featuring Google OAuth Sign-In, JWT persistence, custom watchlists, global watched history, and unreleased-title guards.",
      metrics: "Google OAuth & JWT • Automated Backend Test Suite",
      tags: ["TypeScript", "React Native", "Expo", "Node.js", "Express", "Prisma", "PostgreSQL"],
      githubUrl: "https://github.com/Kinshu15/cineVault",
    },
    {
      id: "athena-proctor",
      title: "Athena — AI Proctoring & Examination System",
      category: "AI/ML",
      year: "2026",
      description: "Multi-modal desktop examination and proctoring platform built with Electron, React, and Express. Enforces camera, screen-share, and fullscreen locks with behavioral flagging, integrity snapshots, and AI quiz generation.",
      metrics: "Live Hardware Proctoring • Grok / Groq AI Quiz Generation",
      tags: ["Electron", "React", "JavaScript", "Node.js", "Express", "Vite"],
      githubUrl: "https://github.com/Kinshu15/proctor",
    }
  ],
  experiences: [
    {
      role: "AI / ML Engineer",
      company: "Tech Systems Lab",
      period: "2024 — Present",
      description: "Architecting end-to-end machine learning services, building RAG systems, and deploying models to high-throughput production environments.",
      highlights: [
        "Implemented distributed vector search pipeline improving document query speeds by 40%",
        "Designed and maintained containerized microservices handling 50k+ daily inference requests"
      ]
    },
    {
      role: "Full-Stack Software Developer",
      company: "Software Innovations",
      period: "2023 — 2024",
      description: "Developed user-facing web applications, REST APIs, and integrated intelligent predictive features into core products.",
      highlights: [
        "Built responsive web applications with Next.js, React, and TypeScript",
        "Streamlined CI/CD pipelines reducing deployment friction by 60%"
      ]
    }
  ]
};
