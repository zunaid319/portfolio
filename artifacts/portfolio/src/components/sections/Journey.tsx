import { motion } from "framer-motion";
import { Play, CheckCircle2 } from "lucide-react";

const episodes = [
  {
    episode: "EP. 01",
    year: "Origin",
    duration: "The Spark",
    title: "Pure Curiosity",
    description: "It started with dismantling computers and writing simple scripts. The screen was a canvas, and code was the brush.",
    status: "Watched",
  },
  {
    episode: "EP. 02",
    year: "Season 1",
    duration: "Crafting Identity",
    title: "Graphic Designer",
    description: "Learned the fundamental rules of visual communication. Mastered typography, color psychology, and layout systems to craft brand identities.",
    status: "Watched",
  },
  {
    episode: "EP. 03",
    year: "Season 2",
    duration: "Interface Logic",
    title: "Responsive Web Design",
    description: "Bridging visual artistry with code. Mastered modern CSS grids, flexbox, and mobile-first layouts to deliver pixel-perfect responsive interfaces.",
    status: "Watched",
  },
  {
    episode: "EP. 04",
    year: "Season 3",
    duration: "Scaling Impact",
    title: "Digital Marketer",
    description: "Translated visual appeal into measurable growth. Orchestrated high-converting campaigns, analyzed data funnels, and scaled client reach.",
    status: "Watched",
  },
  {
    episode: "EP. 05",
    year: "Season 4",
    duration: "Engineering Startups",
    title: "MVP Developer",
    description: "Bridged the gap between design and functionality. Built robust, scalable minimum viable products and web apps for ambitious founders.",
    status: "Watched",
  },
  {
    episode: "EP. 06",
    year: "Season 5",
    duration: "Community Impact",
    title: "Career Advisor",
    description: "Giving back to the community. Mentoring the next generation of freelancers, designers, and developers to thrive internationally.",
    status: "Watched",
  },
  {
    episode: "EP. 07",
    year: "Current Season",
    duration: "Now Streaming",
    title: "Working Full Time Remotely",
    description: "Engineering and scaling client products globally. Designing clean interfaces, writing modular code, and collaborating with cross-functional teams anywhere.",
    status: "Now Playing",
  },
];

export function Journey() {
  return (
    <section className="py-20 bg-[#141414] relative border-t border-neutral-800" id="journey">
      <div className="container px-4 md:px-8 mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-neutral-800 gap-4">
          <div>
            <span className="text-[#E50914] text-xs font-extrabold uppercase tracking-widest">
              Season Timeline
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Episodes: The Journey
            </h2>
          </div>
          <div className="text-sm text-neutral-400">
            Series: <span className="text-white font-semibold">Zunaid Islam</span> · 7 Episodes
          </div>
        </div>

        {/* Netflix Episode List Style */}
        <div className="flex flex-col divide-y divide-neutral-800/80">
          {episodes.map((ep, idx) => {
            const isCurrent = ep.status === "Now Playing";

            return (
              <motion.div
                key={ep.episode}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`py-6 px-4 md:px-6 rounded-md transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 group ${
                  isCurrent ? "bg-neutral-900/60 border border-[#E50914]/40" : "hover:bg-neutral-900/40"
                }`}
              >
                <div className="flex items-start md:items-center gap-4">
                  {/* Episode Number or Play Icon */}
                  <div className="flex-shrink-0 w-12 text-center">
                    <span className="text-xl md:text-2xl font-black text-neutral-500 group-hover:text-white transition-colors">
                      {idx + 1}
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-[#E50914]">{ep.episode}</span>
                      <span className="text-neutral-500 text-xs">·</span>
                      <span className="text-neutral-400 text-xs">{ep.duration}</span>
                      {isCurrent && (
                        <span className="ml-2 bg-[#E50914] text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                          LIVE
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-[#E50914] transition-colors">
                      {ep.title}
                    </h3>
                    <p className="text-sm text-neutral-400 max-w-2xl mt-1 leading-relaxed">
                      {ep.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end md:justify-center self-end md:self-center gap-3">
                  <span className="text-xs font-semibold text-neutral-400 group-hover:text-neutral-200">
                    {ep.year}
                  </span>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center ${
                    isCurrent 
                      ? "border-[#E50914] bg-[#E50914] text-white" 
                      : "border-neutral-600 bg-neutral-800 text-neutral-300 group-hover:border-white group-hover:text-white"
                  }`}>
                    {isCurrent ? <Play className="w-3.5 h-3.5 fill-white" /> : <CheckCircle2 className="w-4 h-4 text-neutral-400" />}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
