import { motion } from "framer-motion";
import { useState } from "react";
import { Play, Plus, ThumbsUp, ChevronDown, ExternalLink, ChevronRight, ChevronLeft, Check, Sparkles } from "lucide-react";

import stcLogo from "../../assets/stc_logo.jpg";
import sauceLogo from "../../assets/sauce_logo_thumb.jpg";
import newrangeLogo from "../../assets/newrange_logo.png";
import vibeThumb from "../../assets/vibe_thumbnail.jpg";
import nexgenThumb from "../../assets/nexgen_thumbnail.jpg";
import luminaryThumb from "../../assets/luminary_thumbnail.jpg";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  match: string;
  badge?: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
}

const trendingProjects: ProjectItem[] = [
  {
    id: "stc",
    title: "STC Mental Health",
    category: "Empowerment & Life Skills Platform",
    match: "99% Match",
    badge: "TOP 10",
    year: "2026",
    description: "A comprehensive mental health advocacy web platform featuring interactive program registries, transportation booking, and accessibility workflows.",
    tags: ["React", "Tailwind", "Responsive", "Accessible"],
    image: stcLogo,
    link: "https://stcmhep.org/",
  },
  {
    id: "sauce",
    title: "Sauce The City",
    category: "Concessions & Foodservice Brand",
    match: "98% Match",
    badge: "TRENDING",
    year: "2026",
    description: "High-volume stadium and airport concession brand system with interactive menu strategy, digital signage guidelines, and brand architecture.",
    tags: ["Branding", "UI/UX", "Menu Strategy", "Design Systems"],
    image: sauceLogo,
    link: "https://saucethecity.com/",
  },
  {
    id: "newrange",
    title: "New Range Online",
    category: "Auto Parts E-Commerce Engine",
    match: "97% Match",
    badge: "MOST POPULAR",
    year: "2026",
    description: "Aftermarket truck and car performance catalog featuring live cart drawers, real-time vehicle filtering, and conversion-optimized checkouts.",
    tags: ["E-Commerce", "Next.js", "Full Catalog", "Stripe Checkout"],
    image: newrangeLogo,
    link: "https://newrangeonline.com/",
  },
  {
    id: "nexgen",
    title: "NexGen SaaS Studio",
    category: "B2B Analytics Platform",
    match: "95% Match",
    badge: "AI DRIVEN",
    year: "2025",
    description: "Interactive real-time metrics dashboard designed with dark-mode telemetry, automated alerts, and seamless multi-tenant team workspaces.",
    tags: ["SaaS", "Dashboard", "Tailwind", "Data Viz"],
    image: nexgenThumb,
    link: "https://zunaid.pro.bd/",
  },
  {
    id: "luminary",
    title: "Luminary Launch",
    category: "Hardware Landing Page",
    match: "96% Match",
    badge: "AWARD WINNER",
    year: "2025",
    description: "Cinematic, high-converting product release experience that generated 40% growth in initial pre-orders with smooth scroll animations.",
    tags: ["Cinematic Web", "Framer Motion", "Conversion UI"],
    image: luminaryThumb,
    link: "https://zunaid.pro.bd/",
  },
  {
    id: "vibe",
    title: "Vibe Culture Grid",
    category: "Viral Social Media System",
    match: "94% Match",
    badge: "ORIGINAL",
    year: "2025",
    description: "A visual aesthetic system engineered for high-engagement streetwear branding across Instagram and digital campaign channels.",
    tags: ["Social Branding", "Creative Direction", "Figma"],
    image: vibeThumb,
    link: "https://zunaid.pro.bd/",
  },
];

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [likedList, setLikedList] = useState<Record<string, boolean>>({});
  const [myList, setMyList] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedList((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMyList = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setMyList((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-16 md:py-24 bg-[#141414] relative text-white" id="projects">
      <div className="container px-4 md:px-8 mx-auto">
        {/* Section Header: Netflix Category Row Title */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2 group cursor-pointer">
              <span>Trending Now: Selected Production Works</span>
              <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-white transition-transform group-hover:translate-x-1" />
            </h2>
          </div>
          <span className="text-xs text-neutral-400 hidden sm:inline-block">
            Hover cards for details · Click Play to launch
          </span>
        </div>

        {/* Netflix Card Grid / Carousel Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingProjects.map((project, idx) => {
            const isLiked = likedList[project.id];
            const isInList = myList[project.id];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative bg-[#181818] rounded-md overflow-hidden border border-neutral-800/80 hover:border-neutral-600 transition-all duration-300 hover:shadow-2xl hover:shadow-black/90 hover:z-20 hover:-translate-y-2"
              >
                {/* Thumbnail Header */}
                <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Netflix Rank Tag */}
                  {project.badge && (
                    <div className="absolute top-2 left-2 bg-[#E50914] text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded shadow-md tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3 fill-current" />
                      {project.badge}
                    </div>
                  )}

                  {/* Gradient shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent opacity-90" />
                </div>

                {/* Card Info Body (Netflix Expanded Card Style) */}
                <div className="p-4 sm:p-5 flex flex-col justify-between">
                  {/* Action Controls */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {/* Play Button */}
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-full bg-white text-black hover:bg-neutral-200 flex items-center justify-center transition-transform hover:scale-110 shadow-md"
                        title="Open Project"
                      >
                        <Play className="w-4 h-4 fill-black ml-0.5" />
                      </a>

                      {/* Add to Watchlist */}
                      <button
                        onClick={(e) => toggleMyList(project.id, e)}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                          isInList
                            ? "border-green-500 bg-green-500/20 text-green-400"
                            : "border-neutral-500 hover:border-white bg-[#2a2a2a] text-white"
                        }`}
                        title={isInList ? "In My List" : "Add to My List"}
                      >
                        {isInList ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>

                      {/* Like / Thumb */}
                      <button
                        onClick={(e) => toggleLike(project.id, e)}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                          isLiked
                            ? "border-[#E50914] bg-[#E50914]/20 text-[#E50914]"
                            : "border-neutral-500 hover:border-white bg-[#2a2a2a] text-white"
                        }`}
                        title="Like this work"
                      >
                        <ThumbsUp className="w-4 h-4" />
                      </button>
                    </div>

                    {/* More Info Trigger */}
                    <button
                      onClick={() => setActiveProject(project)}
                      className="w-9 h-9 rounded-full border border-neutral-500 hover:border-white bg-[#2a2a2a] flex items-center justify-center text-white transition-colors"
                      title="Episode Details"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Metadata Row */}
                  <div className="flex items-center gap-2 text-xs mb-2">
                    <span className="text-[#46d369] font-bold">{project.match}</span>
                    <span className="border border-neutral-600 px-1 py-0.2 rounded text-[10px] text-neutral-400">
                      LIVE
                    </span>
                    <span className="text-neutral-400 text-xs">{project.year}</span>
                    <span className="text-neutral-500 font-bold ml-auto text-[11px] truncate max-w-[130px]">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-[#E50914] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-neutral-400 line-clamp-2 mb-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1 border-t border-neutral-800">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Netflix-Style Modal Backdrop & Preview */}
        {activeProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#181818] rounded-lg overflow-hidden border border-neutral-700 shadow-2xl"
            >
              {/* Modal Cover Image */}
              <div className="relative aspect-video w-full bg-neutral-900">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center text-sm font-bold z-10"
                >
                  ✕
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[#E50914] text-xs font-bold uppercase tracking-widest">
                    {activeProject.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                    {activeProject.title}
                  </h2>
                </div>
              </div>

              {/* Modal Details */}
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs mb-4">
                  <span className="text-[#46d369] font-bold text-sm">{activeProject.match}</span>
                  <span className="text-neutral-400">{activeProject.year}</span>
                  <span className="border border-neutral-600 px-1.5 py-0.5 rounded text-neutral-300">
                    Production Verified
                  </span>
                </div>

                <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                  {activeProject.description}
                </p>

                <div className="flex items-center gap-3">
                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#E50914] text-white hover:bg-red-700 px-5 py-2.5 rounded font-bold text-sm transition-colors shadow-lg"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Launch Live Project
                  </a>
                  <button
                    onClick={() => setActiveProject(null)}
                    className="px-5 py-2.5 rounded bg-neutral-700 hover:bg-neutral-600 text-white font-medium text-sm transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
