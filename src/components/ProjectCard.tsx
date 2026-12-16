import Image from "next/image";
import { Trophy, Github, Layout, Puzzle, Terminal } from "lucide-react";
import type { Quest } from "@/data/quests";

/** Quest card presenting a featured project, tech tags, and source repository link. */
export default function ProjectCard({ quest }: { quest: Quest }) {
  const getCategoryStyles = (category: Quest["category"]) => {
    switch (category) {
      case "Web App":
        return { color: "bg-blue-400", icon: Layout };
      case "Extension":
        return { color: "bg-purple-400", icon: Puzzle };
      default:
        return { color: "bg-bubblegum", icon: Terminal };
    }
  };

  const styles = getCategoryStyles(quest.category);
  const CategoryIcon = styles.icon;

  return (
    <article className="bg-white dark:bg-zinc-900 border-[6px] border-white dark:border-zinc-800 shadow-[10px_10px_0_0_#ffc8dd] dark:shadow-[10px_10px_0_0_#4a3a40] rounded-4xl overflow-hidden group hover:-translate-y-3 transition-all duration-300 flex flex-col h-full">
      <div className="h-44 overflow-hidden relative bg-pink-50 dark:bg-zinc-800 border-b-[6px] border-white dark:border-zinc-800">
        <Image
          src={quest.image}
          alt={`${quest.title} — ${quest.category} project preview`}
          fill
          loading="lazy"
          decoding="async"
          placeholder="blur"
          quality={80}
          sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 48px), 395px"
          className="object-cover group-hover:scale-110 transition-transform duration-700 brightness-95 group-hover:brightness-100 dark:opacity-80 dark:group-hover:opacity-100"
        />

        <div className="absolute top-3 right-3">
          <div
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border-2 border-white shadow-md font-pixel text-[8px] uppercase text-white ${styles.color}`}
          >
            <CategoryIcon size={10} aria-hidden="true" />
            {quest.category}
          </div>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-pink-100 dark:bg-pink-900/30 p-1.5 rounded-lg shrink-0">
            <Trophy size={16} className="text-bubblegum" aria-hidden="true" />
          </div>
          <h3 className="font-bold text-gray-700 dark:text-gray-100 text-lg leading-tight group-hover:text-bubblegum transition-colors">
            {quest.title}
          </h3>
        </div>

        <p className="text-gray-500 dark:text-gray-400 text-xs mb-4 leading-relaxed font-medium line-clamp-3">
          {quest.description}
        </p>

        <div className="mt-auto">
          <div className="flex flex-wrap gap-1.5 mb-5">
            {quest.rewards?.map((reward) => (
              <span
                key={reward}
                className="bg-[#fff0f3] dark:bg-pink-900/20 text-bubblegum text-[9px] font-bold px-2 py-1 rounded-md border border-pink-100 dark:border-pink-900/50 uppercase tracking-tighter"
              >
                +{reward}
              </span>
            ))}
          </div>

          <a
            href={quest.repoUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View source code for ${quest.title} on GitHub`}
            className="w-full bg-lavender hover:bg-bubblegum text-white font-pixel text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-[0_4px_0_0_#b596c4] hover:shadow-[0_4px_0_0_#fb6f92] active:translate-y-1 active:shadow-none"
          >
            VIEW_SOURCE <Github size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
