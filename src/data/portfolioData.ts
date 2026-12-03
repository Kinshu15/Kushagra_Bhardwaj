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
      id: "agentic-rag-engine",
      title: "Agentic RAG Knowledge Engine",
      category: "AI/ML",
      year: "2026",
      description: "An intelligent retrieval-augmented generation pipeline with hybrid dense/sparse search, dynamic query routing, and automated factual verification for complex technical documents.",
      metrics: "<85ms retrieval latency • 94% hallucination reduction",
      tags: ["PyTorch", "FastAPI", "Vector Search", "LangChain", "Next.js"],
      githubUrl: "https://github.com",
      demoUrl: "https://demo.example.com",
    },
    {
      id: "vision-defect-detector",
      title: "Edge Vision Defect Detection Pipeline",
      category: "AI/ML",
      year: "2025",
      description: "Real-time automated computer vision system fine-tuned on custom industrial dataset for defect classification and bounding box localization with ONNX optimization.",
      metrics: "60+ FPS inference on edge hardware • 96.8% mAP@50",
      tags: ["PyTorch", "YOLOv8", "ONNX Runtime", "OpenCV", "Docker"],
      githubUrl: "https://github.com",
      demoUrl: "https://demo.example.com",
    },
    {
      id: "mlops-platform",
      title: "Telemetry & Model Serving Gateway",
      category: "Systems",
      year: "2025",
      description: "A lightweight proxy and monitoring dashboard for managing LLM traffic, tracking token usage, caching semantic embeddings, and automated failover.",
      metrics: "3.2x cache hit rate improvement • P99 < 35ms",
      tags: ["Python", "FastAPI", "Redis", "PostgreSQL", "Docker", "TypeScript"],
      githubUrl: "https://github.com",
      demoUrl: "https://demo.example.com",
    },
    {
      id: "dev-intelligence-workbench",
      title: "DevMetrics — Full-Stack Developer Analytics",
      category: "Full Stack",
      year: "2024",
      description: "A developer analytics tool syncing with GitHub to visualize engineering velocity, code churn, and PR review bottlenecks with automated AI summaries.",
      metrics: "Real-time WebSockets • Automated weekly summaries",
      tags: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS", "GitHub API"],
      githubUrl: "https://github.com",
      demoUrl: "https://demo.example.com",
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
