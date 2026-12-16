export const projects = [
  {
    number: "01",
    name: "DailyCart",
    type: "Commerce platform",
    description: "A grocery delivery ecosystem connecting customers, delivery partners, and operations through a mobile-first experience.",
    details: "A full-stack product built around practical commerce workflows: customer authentication, cart and checkout, order tracking, delivery operations, and an administrative surface.",
    stack: ["Next.js", "React", "Firebase", "Android", "Kotlin"],
    category: "Full-stack",
    status: "In development",
    links: { live: "https://getbaskit.netlify.app/", github: "https://github.com/redux-next/baskit" },
    visual: "cart"
  },
  {
    number: "02",
    name: "CivicSense AI",
    type: "AI / civic technology",
    description: "An exploration of how AI interfaces can make civic information and public-facing workflows easier to navigate.",
    details: "A concept-stage project focused on clear information architecture and accessible AI-assisted experiences. Add the verified repository and demo links when ready.",
    stack: ["AI", "Next.js", "Firebase"],
    category: "AI / ML",
    status: "Exploration",
    links: { live: "", github: "" },
    visual: "civic"
  },
  {
    number: "03",
    name: "AI Study Assistant",
    type: "Learning tools",
    description: "An AI-assisted study experience designed to help learners work with information and study materials.",
    details: "A learning-focused application concept using an AI provider integration and a modern web stack. Replace this overview with measured capabilities as the product evolves.",
    stack: ["Next.js", "OpenRouter", "Neon", "AI"],
    category: "AI / ML",
    status: "Prototype",
    links: { live: "", github: "" },
    visual: "study"
  },
  {
    number: "04",
    name: "RGB Particle Portrait",
    type: "Creative coding",
    description: "A Python experiment that reconstructs a portrait from animated, colorful particles.",
    details: "A computer-graphics experiment using Python, Pygame, NumPy, and Pillow to sample image data and render a recognizable particle-based portrait.",
    stack: ["Python", "Pygame", "NumPy", "Pillow"],
    category: "Creative coding",
    status: "Experiment",
    links: { live: "", github: "https://github.com/redux-next" },
    visual: "particles"
  },
  {
    number: "05",
    name: "Atmos Android",
    type: "Android application",
    description: "An Android development project exploring native app structure and practical mobile workflows.",
    details: "A Kotlin-based Android project. Update this case study with the exact feature set and public repository link before publishing.",
    stack: ["Kotlin", "Android", "Gradle"],
    category: "Android",
    status: "Development",
    links: { live: "", github: "https://github.com/redux-next/AtmosAndroid" },
    visual: "android"
  }
] as const;

export const skillGroups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS"] },
  { title: "Backend & data", items: ["Node.js", "Firebase", "Firestore", "Neon", "REST APIs"] },
  { title: "Mobile", items: ["Android", "Kotlin", "Jetpack / Android tooling", "WebView integration"] },
  { title: "Exploration", items: ["Python", "NumPy", "Pygame", "AI / ML", "LLM integrations", "AI security"] }
] as const;

export const socials = {
  github: "https://github.com/redux-next",
  portfolio: "https://gyanamdev.vercel.app",
  email: "mailto:ggyanam869@gmail.com"
};
