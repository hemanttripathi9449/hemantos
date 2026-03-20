export const userConfig = {
  os: {
    name: "HEMANTOS",
    version: "1.0.0",
    accent: "#00ffa3",
    theme: "dark",
  },

  user: {
    name: "Hemant Tripathi",
    title: "Senior Tech Lead | Full-Stack Engineer | SaaS Architect",
    
    experience: "4+ Years",
    currentRole: "Senior Software Engineer / Tech Lead",

    bio: "I design and build scalable SaaS and ERP systems with real business impact. Specialized in Frappe, Node.js, and React. Strong focus on performance, system architecture, and product thinking. Currently leading end-to-end system development and exploring AI-driven products.",

    specialization: [
      "ERP Systems (Frappe / ERPNext)",
      "SaaS Architecture",
      "Workflow Automation",
    ],

    avatar: "HT",
    location: "Delhi, India",

    contact: {
      email: "your-real-email@gmail.com",
      github: "https://github.com/your-username",
      linkedin: "https://linkedin.com/in/your-username",
    },

    availability: "Open to freelance, consulting, and SaaS collaborations",
  },

  achievements: [
    "Built and deployed multiple ERP systems used in production",
    "Improved warehouse operations efficiency with optimized picking system",
    "Designed scalable SaaS architecture templates for rapid development",
    "Handled end-to-end system design, backend, and frontend delivery",
  ],

  projects: [
    {
      id: "p1",
      name: "Frappe ERP Customization Suite",
      desc: "End-to-end ERP customization including purchase, sales, and warehouse automation with dynamic cost center mapping and workflow optimization.",
      impact: "Streamlined operations and reduced manual work significantly",
      tech: ["Frappe", "Python", "ERPNext", "MariaDB"],
      status: "Live" as const,
      color: "#00ffa3",
    },
    {
      id: "p2",
      name: "Warehouse Picking Optimization System",
      desc: "Advanced pick list system with user assignment, push notifications, and real-time updates.",
      impact: "Improved operational efficiency and reduced picking errors",
      tech: ["Frappe", "JavaScript", "Redis", "Realtime"],
      status: "Live" as const,
      color: "#a78bfa",
    },
    {
      id: "p3",
      name: "HubSpot Integration Engine",
      desc: "Custom integration layer connecting CRM workflows with backend systems.",
      impact: "Automated lead flow and reduced manual CRM effort",
      tech: ["Node.js", "HubSpot API", "Express"],
      status: "Live" as const,
      color: "#f59e0b",
    },
    {
      id: "p4",
      name: "HemantOS Web Portfolio",
      desc: "Interactive WebOS-style portfolio with 3D UI and terminal interface.",
      tech: ["Next.js", "Three.js", "Zustand", "Framer Motion"],
      status: "WIP" as const,
      color: "#38bdf8",
    },
    {
      id: "p5",
      name: "SaaS System Architecture Templates",
      desc: "Reusable scalable system design patterns for SaaS apps.",
      tech: ["Node.js", "React", "System Design"],
      status: "WIP" as const,
      color: "#fb7185",
    },
  ],

  skills: {
    Frontend: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "Framer Motion",
    ],
    Backend: [
      "Node.js",
      "Frappe Framework",
      "Python",
      "Express",
      "REST APIs",
    ],
    Systems: [
      "SaaS Architecture",
      "ERP Systems",
      "Workflow Automation",
      "System Design",
    ],
    DevOps: [
      "Docker",
      "NGINX",
      "CI/CD",
      "Linux",
    ],
    Tools: [
      "Git",
      "VS Code",
      "Postman",
      "HubSpot",
    ],
  } as Record<string, string[]>,

  taskbarApps: ["about", "projects", "skills", "contact", "terminal"] as string[],

  terminal: {
    motd: `Welcome to HEMANTOS OS v1.0.0
Senior Tech Lead System Loaded.
Type 'help' to explore capabilities.
`,
  },
};

export type ProjectStatus = "Live" | "WIP";

export type Project = {
  id: string;
  name: string;
  desc: string;
  impact?: string;
  tech: string[];
  status: ProjectStatus;
  color: string;
};