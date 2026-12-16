import {
  Atom,
  Box,
  Coffee,
  Cpu,
  Database,
  FileJson,
  Github,
  Globe,
  Layers,
  Layout,
  Server,
  Settings,
  Terminal,
  Wind,
  type LucideIcon,
} from "lucide-react";
import About from "@/components/About";
import Contact from "@/components/Contact";
import GridTrail from "@/components/GridTrail";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import SkillCard from "@/components/SkillCard";
import { QUESTS } from "@/data/quests";

interface SkillItem {
  icon: LucideIcon;
  name: string;
  colorClass: string;
  rarityColor: string;
}

const SKILLS: SkillItem[] = [
  {
    icon: Globe,
    name: "HTML",
    colorClass: "bg-orange-50 text-orange-500",
    rarityColor: "bg-orange-400",
  },
  {
    icon: Layout,
    name: "CSS",
    colorClass: "bg-blue-50 text-blue-500",
    rarityColor: "bg-blue-400",
  },
  {
    icon: FileJson,
    name: "JavaScript",
    colorClass: "bg-yellow-50 text-yellow-600",
    rarityColor: "bg-yellow-400",
  },
  {
    icon: Atom,
    name: "React",
    colorClass: "bg-cyan-50 text-cyan-500",
    rarityColor: "bg-cyan-400",
  },
  {
    icon: Wind,
    name: "Tailwind",
    colorClass: "bg-sky-50 text-sky-500",
    rarityColor: "bg-sky-400",
  },
  {
    icon: Server,
    name: "Node.js",
    colorClass: "bg-emerald-50 text-emerald-600",
    rarityColor: "bg-emerald-500",
  },
  {
    icon: Layers,
    name: "Express",
    colorClass: "bg-slate-100 text-slate-600",
    rarityColor: "bg-slate-500",
  },
  {
    icon: Coffee,
    name: "Java",
    colorClass: "bg-red-50 text-red-600",
    rarityColor: "bg-red-500",
  },
  {
    icon: Box,
    name: "Python",
    colorClass: "bg-indigo-50 text-indigo-500",
    rarityColor: "bg-indigo-400",
  },
  {
    icon: Cpu,
    name: "C Language",
    colorClass: "bg-violet-50 text-violet-600",
    rarityColor: "bg-violet-500",
  },
  {
    icon: Database,
    name: "SQL",
    colorClass: "bg-blue-100 text-blue-700",
    rarityColor: "bg-blue-600",
  },
  {
    icon: Database,
    name: "Postgres",
    colorClass: "bg-indigo-100 text-indigo-600",
    rarityColor: "bg-indigo-500",
  },
  {
    icon: Database,
    name: "MongoDB",
    colorClass: "bg-green-50 text-green-600",
    rarityColor: "bg-green-500",
  },
  {
    icon: Settings,
    name: "Linux",
    colorClass: "bg-zinc-100 text-zinc-700",
    rarityColor: "bg-zinc-600",
  },
  {
    icon: Terminal,
    name: "Bash",
    colorClass: "bg-pink-50 text-bubblegum",
    rarityColor: "bg-bubblegum",
  },
];

/** Main portfolio page rendered statically on the server with isolated client islands. */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-grid  transition-colors duration-500 overflow-x-hidden">
      <GridTrail />
      <Navbar />
      <div className="relative z-10">
        <main>
          <section className="pt-32 flex flex-col items-center justify-center text-center px-4">
            <div className="relative">
              <h1 className="flex flex-col items-center">
                <span className="text-l font-medium text-gray-500 dark:text-gray-300 tracking-widest uppercase leading-none">
                  Hi, I&apos;m
                </span>
                <span className="text-7xl font-bold font-pixel text-lavender drop-shadow-[6px_6px_0px_#fb6f92] -mt-1 ">
                  Nazmin!
                </span>
              </h1>

              <div
                className="absolute -bottom-4 -right-10 text-pop-pink animate-pulse text-2xl"
                aria-hidden="true"
              >
                💖
              </div>
            </div>

            <p className="mt-10 text-lg text-gray-600 dark:text-gray-300 max-w-md font-medium leading-relaxed">
              <span className="text-bubblegum font-bold">Backend developer</span>{" "}
              with a soft aesthetic and strong logic
            </p>

            <a
              href="https://github.com/Nazmin-Babubaker"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center gap-3 bg-bubblegum hover:bg-pop-pink text-white font-pixel text-sm px-8 py-4 rounded-2xl border-[3px] border-white shadow-[0_6px_0_0_#cdb4db] active:shadow-none active:translate-y-1 transition-all group"
            >
              <span>VIEW_MY_DUNGEON</span>
              <Github
                size={20}
                className="group-hover: transition-transform"
                aria-hidden="true"
              />
            </a>
          </section>

          <About />

          <section
            id="inventory"
            aria-labelledby="equipments-heading"
            className="mt-32 px-4 max-w-7xl mx-auto pb-40"
          >
            <div className="flex flex-col items-center justify-center gap-2 mb-16">
              <h2
                id="equipments-heading"
                className="font-pixel text-4xl text-bubblegum drop-shadow-[3px_3px_0px_#ffc8dd]"
              >
                EQUIPMENTS
              </h2>
              <p className="font-mono text-xs text-lavender uppercase tracking-widest">
                My arsenal of choice
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {SKILLS.map((skill) => (
                <SkillCard
                  key={skill.name}
                  icon={skill.icon}
                  name={skill.name}
                  colorClass={skill.colorClass}
                  rarityColor={skill.rarityColor}
                />
              ))}
            </div>
          </section>

          <section
            id="quests"
            aria-labelledby="quests-heading"
            className="mt-32 px-4 max-w-7xl mx-auto pb-40"
          >
            <div className="flex flex-col items-center justify-center gap-2 mb-16">
              <h2
                id="quests-heading"
                className="font-pixel text-4xl text-bubblegum drop-shadow-[3px_3px_0px_#ffc8dd]"
              >
                QUEST_LOG
              </h2>
              <p className="font-mono text-xs text-lavender uppercase tracking-widest">
                The archive of missions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {QUESTS.map((quest) => (
                <ProjectCard key={quest.id} quest={quest} />
              ))}
            </div>
          </section>

          <Contact />
        </main>

        <footer className="text-center font-pixel text-[10px] text-lavender dark:text-gray-500 pb-10">
          © 2026 NAZMIN // MADE WITH SPARKLES &amp; REACT
        </footer>
      </div>
    </div>
  );
}
