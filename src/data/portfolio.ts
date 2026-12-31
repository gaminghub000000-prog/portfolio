export type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
  repo?: string;
};

export const portfolio = {
  name: "Your Name",
  handle: "gaminghub000000-prog",
  role: "Developer & Designer",
  location: "Available Worldwide",
  availability: "Open to opportunities",
  tagline: "I build fast, thoughtful web apps and digital experiences.",
  about:
    "Update this section in src/data/portfolio.ts with your story, focus areas, and what you enjoy building. Every push to the main branch automatically deploys live via Vercel.",
  email: "chulbulaayu@gmail.com",
  social: {
    github: "https://github.com/gaminghub000000-prog",
    linkedin: "",
    twitter: "",
  },
  skills: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
    "Git & GitHub",
    "Vercel",
  ],
  projects: [
    {
      title: "Project One",
      description:
        "A concise summary of what this project does, the problem it solves, and the outcome.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
      href: "https://github.com/gaminghub000000-prog/portfolio",
      repo: "https://github.com/gaminghub000000-prog/portfolio",
    },
    {
      title: "Project Two",
      description:
        "Highlight another favorite build—mention the stack, architecture, or metrics that matter.",
      tags: ["React", "Node.js", "API"],
      href: "https://github.com/gaminghub000000-prog",
    },
    {
      title: "Project Three",
      description:
        "Showcase an experiment, open-source tool, or UI system you designed and shipped.",
      tags: ["Design System", "UI/UX", "Vercel"],
      href: "https://github.com/gaminghub000000-prog",
    },
  ] satisfies Project[],
};
