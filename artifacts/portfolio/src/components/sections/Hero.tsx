import { motion } from "framer-motion";
import { Play, Info, Flame, Award, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import profileImg from "../../assets/profile.jpg";

export function Hero() {
  const [muted, setMuted] = useState(true);

  return (
    <section id="hero" className="relative min-h-[90vh] md:min-h-screen flex items-end md:items-center overflow-hidden pb-20 pt-28 md:pt-0 bg-[#141414]">
      {/* Background Billboard Art with Netflix Gradient Overlays */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {/* Billboard Image Layer */}
        <div className="absolute right-0 top-0 w-full lg:w-3/5 h-full opacity-60 lg:opacity-75 overflow-hidden">
          <img
            src={profileImg}
            alt="Featured Creator"
            className="w-full h-full object-cover object-top filter brightness-90 contrast-105"
          />
        </div>

        {/* Netflix Vignette / Gradient overlays */}
        {/* Left-to-right fade for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/90 lg:via-[#141414]/70 to-transparent" />
        {/* Bottom-to-top dark fade for seamless carousel transition */}
        <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-[#141414] via-[#141414]/70 to-transparent" />
        {/* Top-to-bottom dark fade for header clearance */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />
      </div>

      <div className="container relative z-10 px-4 md:px-8 mx-auto">
        <div className="max-w-2xl text-left">
          {/* Netflix "ORIGINAL / SERIES" badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-3"
          >
            <span className="text-[#E50914] font-extrabold text-xs md:text-sm tracking-[0.25em] uppercase flex items-center gap-1.5">
              <span className="w-4 h-4 bg-[#E50914] text-white flex items-center justify-center font-black rounded-[2px] text-[10px]">
                N
              </span>
              ORIGINAL PORTFOLIO
            </span>
          </motion.div>

          {/* Cinematic Title / Hook */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4 leading-[1.05]"
          >
            A BOY WHO SAW <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E50914] to-red-600 drop-shadow-[0_4px_16px_rgba(229,9,20,0.5)]">
              MAGIC
            </span>{" "}
            INSIDE CODE.
          </motion.h1>

          {/* Ranking & Match metadata pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center gap-3 text-xs md:text-sm mb-4 font-semibold"
          >
            <span className="text-[#46d369] font-bold">99% Match</span>
            <span className="border border-neutral-600 px-1.5 py-0.5 rounded text-neutral-300 text-xs">
              HD
            </span>
            <span className="border border-neutral-600 px-1.5 py-0.5 rounded text-neutral-300 text-xs">
              ULTRA 4K
            </span>
            <span className="text-neutral-400">2026</span>
            <span className="flex items-center gap-1 text-white bg-[#E50914]/20 border border-[#E50914]/40 px-2 py-0.5 rounded text-xs">
              <Flame className="w-3.5 h-3.5 text-[#E50914]" />
              #1 in Creative Tech & Development
            </span>
          </motion.div>

          {/* Logline / Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-sm md:text-base lg:text-lg text-neutral-300 mb-8 leading-relaxed max-w-xl font-normal drop-shadow-md"
          >
            What began as late-night curiosity evolved into a 6+ year career crafting high-performance web products, scalable MVPs, viral visual systems, and empowering 500+ creators.
          </motion.p>

          {/* Netflix Play & More Info Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex items-center gap-4 flex-wrap"
          >
            {/* Play Button */}
            <button
              onClick={() => {
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center justify-center gap-2.5 bg-white text-black hover:bg-neutral-200 px-6 sm:px-8 py-3 rounded-md font-bold text-sm sm:text-base transition-all duration-200 shadow-lg hover:scale-105 active:scale-95"
            >
              <Play className="w-5 h-5 fill-black" />
              <span>Watch Projects</span>
            </button>

            {/* More Info Button */}
            <button
              onClick={() => {
                document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center justify-center gap-2 bg-neutral-600/70 hover:bg-neutral-600/90 text-white px-6 sm:px-7 py-3 rounded-md font-semibold text-sm sm:text-base backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <Info className="w-5 h-5" />
              <span>Episodes & Journey</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Maturity Rating Pill & Mute Button on bottom right (Netflix style) */}
      <div className="absolute right-0 bottom-16 z-20 hidden md:flex items-center gap-3">
        <button
          onClick={() => setMuted(!muted)}
          className="w-10 h-10 rounded-full border border-neutral-500/60 bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:border-white transition-colors"
          title="Toggle Ambient Audio"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#E50914]" />}
        </button>
        <div className="bg-[#141414]/80 border-l-2 border-neutral-400 pl-3 pr-6 py-1.5 text-xs font-bold text-neutral-300">
          PRO · 6+ YRS
        </div>
      </div>
    </section>
  );
}
