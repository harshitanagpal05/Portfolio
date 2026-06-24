// Portfolio Data — Harshita Nagpal

export const personalInfo = {
  name: "Harshita Nagpal",
  roles: ["Full Stack Developer", "AI/ML Engineer"],
  bio: `I'm a Full Stack Developer and AI/ML Engineer, currently pursuing B.Tech CSE at GLA University (2028). Passionate about building scalable web applications and intelligent AI-powered systems. Active open-source contributor under GirlScript Summer of Code '26.`,
  bioExtended: `Building intelligent applications with AI, ML and scalable web technologies.`,
  education: {
    university: "GLA University",
    degree: "B.Tech Computer Science & Engineering",
    period: "2022 – 2026",
  },
  socials: {
    github: "https://github.com/harshitanagpal05",
    codolio: "https://codolio.com/profile/harshitaNagpal",
    leetcode: "https://leetcode.com/harshitanagpal",
    linkedin: "#",
    email: "workharshita@outlook.com",
  },
};

export const sections = [
  { id: "projects", number: "01", title: "Featured Projects", subtitle: "Personal Builds" },
  { id: "open-source", number: "02", title: "Open Source", subtitle: "GSSoC '26 Contributions" },
];

export const portfolioItems = {
  projects: [
    {
      id: 1,
      title: "Enso AI",
      description: "AI Mental Wellness Platform",
      tech: ["React", "Supabase", "Node.js", "AI"],
      link: "https://github.com/harshitanagpal05/enso-ai",
      colors: ["#7c3aed", "#a78bfa"],
      size: "large",
    },
    {
      id: 2,
      title: "VoxAI",
      description: "Real-Time Voice Translator — speech input, 10+ languages, TTS playback, voice commands",
      tech: ["Python", "SpeechRecognition", "gTTS", "OpenCV", "Tkinter"],
      link: "https://github.com/harshitanagpal05/VoxAI",
      colors: ["#059669", "#6ee7b7"],
      size: "large",
    },
    {
      id: 3,
      title: "Ai_deepfake",
      description: "AI-powered Deepfake Detection System — detects AI-generated/manipulated images using deep learning",
      tech: ["PyTorch", "DenseNet121", "FastAPI", "JavaScript"],
      link: "https://github.com/harshitanagpal05/Ai_deepfake",
      colors: ["#dc2626", "#fca5a5"],
      size: "large",
    },
    {
      id: 4,
      title: "AI Legal Assistance",
      description: "Web-based platform using AI to provide simplified legal guidance. Ask legal questions and understand laws in plain language.",
      tech: ["Python", "AI", "Web", "REST API"],
      link: "https://github.com/harshitanagpal05/Ai-legal-assistance",
      colors: ["#2563eb", "#93c5fd"],
      size: "large",
    },
  ],
  "open-source": [
    {
      id: 1,
      title: "HELPDESK.AI",
      description: "Schema refactor, merge conflict resolution, offline model graceful degradation. PRs merged.",
      tech: ["Node.js", "MongoDB", "Python", "REST API"],
      link: "https://github.com/ritesh-1918/HELPDESK.AI",
      colors: ["#d97706", "#fcd34d"],
      size: "large",
    },
    {
      id: 2,
      title: "PixelTruth",
      description: "Fixed model loading bug, resolved ModuleNotFoundError, centralized preprocessing pipeline. PRs merged.",
      tech: ["PyTorch", "FastAPI", "Python"],
      link: "https://github.com/harshitanagpal05/PixelTruth",
      colors: ["#db2777", "#f9a8d4"],
      size: "large",
    },
    {
      id: 3,
      title: "DevTrack",
      description: "Open-source developer productivity dashboard — GitHub stats, PR metrics, streaks & goals.",
      tech: ["TypeScript", "MIT License"],
      link: "https://github.com/Priyanshu-byte-coder/devtrack",
      colors: ["#0891b2", "#67e8f9"],
      size: "large",
    },
  ],
};
