import type { StaticImageData } from "next/image";
import explainerImg from "@/assets/context.webp";
import ritImg from "@/assets/Rit.webp";
import serviceImg from "@/assets/service.webp";
import mentoraImg from "@/assets/mentora.webp";
import accImg from "@/assets/acc.webp";

export interface Quest {
  id: number;
  title: string;
  category: "Extension" | "Web App" | "Other";
  description: string;
  rewards: string[];
  repoUrl: string;
  image: StaticImageData;
}

export const QUESTS: Quest[] = [
  {
    id: 1,
    title: "Contextual Explainer",
    category: "Extension",
    description:
      "An AI-powered assistant that explains content in context by analyzing user input and generating meaningful, easy-to-understand responses.",
    rewards: ["Manifest.json", "JavaScript", "HTML,CSS"],
    repoUrl: "https://github.com/Nazmin-Babubaker/contextual-explainer",
    image: explainerImg,
  },
  {
    id: 2,
    title: "RIT Tracker",
    category: "Web App",
    description:
      "A campus navigation platform with indoor and outdoor mapping that helps users locate departments, facilities, and services using intelligent pathfinding.",
    rewards: ["JS", "Pannellum", "CSS"],
    repoUrl: "https://github.com/Nazmin-Babubaker/RIT_TRACKER",
    image: ritImg,
  },
  {
    id: 3,
    title: "ServiceProvision",
    category: "Web App",
    description:
      "A service-based web platform that connects users with nearby workers for tasks like cleaning, gardening, and plumbing through a role-based system.",
    rewards: ["JS", "Express", "Postgres"],
    repoUrl: "https://github.com/Nazmin-Babubaker/Service-Provision",
    image: serviceImg,
  },
  {
    id: 4,
    title: "Mentora",
    category: "Extension",
    description:
      "An AI-driven mentoring assistant that provides guidance, learning support, and contextual help for users through interactive conversations.",
    rewards: ["JS", "HTML", "Gemini API"],
    repoUrl: "https://github.com/Nazmin-Babubaker/SAND",
    image: mentoraImg,
  },
  {
    id: 5,
    title: "Adaptive Cruise Control",
    category: "Other",
    description:
      "A driver-assistance system that automatically maintains safe speed and distance from vehicles ahead using sensor data and control logic.",
    rewards: ["ROS", "Python"],
    repoUrl: "https://github.com/Nazmin-Babubaker/Adaptive-Cruise-Control",
    image: accImg,
  },
];
