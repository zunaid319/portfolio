import { motion } from "framer-motion";
import {
  SiVercel,
  SiEthereum,
  SiSolidity,
  SiGooglegemini,
  SiPolygon,
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiGithub,
} from "react-icons/si";
import { Orbit, Bot } from "lucide-react";

const tools = [
  { name: "Antigravity", icon: Orbit },
  { name: "Claude", icon: Bot },
  { name: "Gemini", icon: SiGooglegemini },
  { name: "Vercel", icon: SiVercel },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Ethereum", icon: SiEthereum },
  { name: "Solidity", icon: SiSolidity },
  { name: "Polygon", icon: SiPolygon },
  { name: "GitHub", icon: SiGithub },
];

export function TechLogos() {
  return (
    <section className="py-12 bg-[#F7F7F7] border-y border-[#E6E6E6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <p
          className="text-xs uppercase tracking-[0.15em] text-[#666666] font-medium mb-8"
          style={{ fontFamily: "'Instrument Sans', sans-serif" }}
        >
          Core Stack &amp; Ecosystem
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                whileHover={{ y: -2 }}
                className="group flex flex-col items-center gap-2 cursor-default"
              >
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#666666] group-hover:text-[#0D0F17] transition-colors duration-200" />
                <span
                  className="text-[11px] font-medium text-[#666666] group-hover:text-[#0D0F17] transition-colors duration-200"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                >
                  {tool.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
