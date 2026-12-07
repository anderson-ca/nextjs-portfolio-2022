export type Technology = "CSS" | "HTML" | "JavaScript" | "Next.js" | "React" | "Three.js";

type Project = {
  title: string;
  description: string;
  srcCodeURL: string;
  websiteURL: string;
  technologies: readonly Technology[];
};

export const projects: readonly Project[] = [
  {
    title: "Travel Agency",
    description:
      "Travel agency landing page with a stunning hero section, flex card layout, and a service description page.",
    srcCodeURL: "https://github.com/anderson-ca/travel-agency",
    websiteURL: "https://travel-agency-two.vercel.app/",
    technologies: ["CSS", "React", "Next.js"],
  },
  {
    title: "Trial Portfolio",
    description:
      "Static single-page portfolio demonstrating a balanced layout and overall good composition.",
    srcCodeURL:
      "https://github.com/anderson-ca/next-portfolio-static/tree/main",
    websiteURL: "https://next-portfolio-static.vercel.app/",
    technologies: ["CSS", "React", "Next.js"],
  },
  {
    title: "Crypto Tracker",
    description:
      "Cryptocurrency price tracking web application, built using react hooks and Axios.",
    srcCodeURL:
      "https://github.com/anderson-ca/cryptocurrency-tracker/tree/master",
    websiteURL: "https://cryptocurrency-tracker-peach.vercel.app",
    technologies: ["CSS", "React"],
  },
  {
    title: "Sign Up Page",
    description:
      "I created this high-fidelity responsive sign up form, with validation, for a Codementor challenge.",
    srcCodeURL: "https://github.com/anderson-ca/sign-up-page.git",
    websiteURL: "https://sign-up-page-eight.vercel.app/",
    technologies: ["HTML", "CSS", "React", "Next.js"],
  },
  {
    title: "3D Hero Section",
    description:
      "Beautiful hero section with a three-dimensional Isometric sphere design.",
    srcCodeURL: "https://github.com/anderson-ca/threejs-sphere/tree/master",
    websiteURL: "https://threejs-sphere-one.vercel.app",
    technologies: ["HTML", "CSS", "JavaScript", "Three.js"],
  },
  {
    title: "Scroll Animation",
    description: "Vertical page scroll animation single page layout.",
    srcCodeURL: "https://github.com/anderson-ca/scroll-animation/tree/master",
    websiteURL: "https://scroll-animation-eight.vercel.app",
    technologies: ["HTML", "CSS", "JavaScript", "Three.js"],
  },
];
