import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Code2, Cpu, Layers, Calendar } from "lucide-react";

const focusAreas = [
  {
    id: "web3",
    label: "Web3 & Blockchain",
    icon: Layers,
    bg: "bg-[#F3F0FE]",
    text: "text-[#6D28D9]",
    tagline:
      "Building decentralized products and prediction-market platforms like Oddslyn, spanning frontend architecture, wallet connectivity, and multi-chain integrations.",
  },
  {
    id: "product",
    label: "Digital Product Developer",
    icon: Cpu,
    bg: "bg-[#EEF6FF]",
    text: "text-[#1D4ED8]",
    tagline:
      "Turning ideas into functional digital products, from prototypes and MVPs to scalable web apps using AI-assisted development and UI/UX thinking.",
  },
  {
    id: "uiux",
    label: "UI/UX & Brand Systems",
    icon: Code2,
    bg: "bg-[#ECFDF5]",
    text: "text-[#047857]",
    tagline:
      "Bridging 6+ years of visual design, digital branding, and e-commerce strategy with modern frontend engineering.",
  },
];

export function Hero() {
  const [activeTab, setActiveTab] = useState(focusAreas[0].id);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const current = focusAreas.find((f) => f.id === activeTab) || focusAreas[0];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = ((e.clientX / window.innerWidth) - 0.5) * 14;
      const y = ((e.clientY / window.innerHeight) - 0.5) * 10;
      setPupilOffset({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-[88vh] flex flex-col items-center justify-between bg-white px-4 sm:px-6 pt-28 pb-0 text-center"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-[16px] sm:text-[18px] text-[#666666] mb-6"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
        >
          <span className="inline-block hover:rotate-12 hover:scale-110 transition-transform cursor-default">
            👋
          </span>
          <span>Assalamu Alaikum</span>
        </motion.div>

        {/* Oversized Display H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[#0D0F17] tracking-[-0.05em] mb-8 select-none"
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "clamp(42px, 9.5vw, 112px)",
            lineHeight: "clamp(48px, 10vw, 116px)",
          }}
        >
          <span className="font-medium">I&apos;m </span>
          <span className="font-bold">Zunaid</span>
        </motion.h1>

        {/* Interactive Focus-Area Pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-6"
        >
          {focusAreas.map((area) => {
            const Icon = area.icon;
            const isActive = area.id === activeTab;
            return (
              <button
                key={area.id}
                onClick={() => setActiveTab(area.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[15px] font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? `${area.bg} ${area.text} scale-105`
                    : "bg-[#F7F7F7] text-[#666666] hover:text-[#0D0F17]"
                }`}
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                <Icon className="w-4 h-4" />
                <span>{area.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Dynamic Tagline */}
        <motion.p
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-2xl text-[16px] sm:text-[18px] text-[#666666] leading-[150%] mb-10"
          style={{ fontFamily: "'Instrument Sans', sans-serif" }}
        >
          {current.tagline}
        </motion.p>

        {/* Primary Pill CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0D0F17] text-white text-[15px] font-medium hover:scale-105 active:scale-95 transition-transform"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Free Meeting</span>
          </a>
        </motion.div>
      </div>

      {/* Interactive Cursor-Following Eyes (Peeking over bottom edge) */}
      <div className="relative w-full h-[66px] sm:h-[98px] md:h-[110px] pt-1 mt-10 flex items-start justify-center gap-4 sm:gap-6 md:gap-8 overflow-hidden select-none">
        {[0, 1].map((eye) => (
          <div
            key={eye}
            className="w-28 h-28 sm:w-44 sm:h-44 md:w-[195px] md:h-[195px] rounded-full bg-white border-[1.5px] border-[#0D0F17] flex items-center justify-center overflow-hidden shrink-0"
          >
            <div
              className="relative w-[62%] h-[62%] rounded-full bg-[#0D0F17] transition-transform duration-200 ease-out"
              style={{
                transform: `translate3d(${pupilOffset.x * 1.4}px, ${pupilOffset.y * 1.2}px, 0)`,
              }}
            >
              <div
                className={`absolute w-[20%] h-[20%] rounded-full bg-white top-[33%] ${
                  eye === 0 ? "right-[11%]" : "left-[11%]"
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
