import { ArrowUpRight } from "lucide-react";

import stcLogo from "../../assets/stc_logo.jpg";
import sauceLogo from "../../assets/sauce_logo_thumb.jpg";
import newrangeLogo from "../../assets/newrange_logo.png";
import nexgenThumb from "../../assets/nexgen_thumbnail.jpg";
import luminaryThumb from "../../assets/luminary_thumbnail.jpg";
import auraThumb from "../../assets/aura_thumbnail.jpg";
import vibeThumb from "../../assets/vibe_thumbnail.jpg";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
  link: string;
  icons?: string[];
}

const recentProjects: ProjectItem[] = [
  {
    id: "stc",
    title: "STC Mental Health",
    category: "Empowerment & Life Skills Platform",
    image: stcLogo,
    link: "https://stcmhep.org/",
  },
  {
    id: "sauce",
    title: "Sauce The City",
    category: "Concessions & Foodservice Brand",
    image: sauceLogo,
    link: "https://saucethecity.com/",
  },
  {
    id: "newrange",
    title: "New Range Online",
    category: "Auto Parts E-Commerce Engine",
    image: newrangeLogo,
    link: "https://newrangeonline.com/",
  },
  {
    id: "aura",
    title: "Aura Brand System",
    category: "Luxury Visual Identity & Web",
    image: auraThumb,
    link: "/project/aura",
  },
];

export function Projects() {
  const marqueeItems = [...recentProjects, ...recentProjects];

  return (
    <section id="projects" className="py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-12 text-center">
        <p
          className="text-sm font-medium text-[#666666] mb-2"
          style={{ fontFamily: "'Instrument Sans', sans-serif" }}
        >
          Selected Works
        </p>
        <h2
          className="text-[32px] sm:text-[44px] md:text-[52px] font-bold text-[#0D0F17] leading-[1.05] tracking-[-0.035em]"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
        >
          Recent Projects
        </h2>
      </div>

      {/* Horizontal Auto-Scrolling Marquee with Left/Right Fade Masks */}
      <div className="relative w-full">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex w-max gap-6 animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused] px-4">
          {marqueeItems.map((project, idx) => (
            <div
              key={`${project.id}-${idx}`}
              className="group w-[300px] sm:w-[360px] shrink-0 bg-[#F7F7F7] rounded-[24px] p-4 sm:p-5"
            >
              <div className="relative h-48 sm:h-56 rounded-[16px] overflow-hidden bg-white mb-4 p-6 flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div>
                <h3
                  className="text-[18px] font-semibold text-[#0D0F17]"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-xs text-[#666666]"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                >
                  {project.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Pill CTA & SellAnyCode Badge */}
      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D0F17] text-white text-[15px] font-medium hover:scale-105 active:scale-95 transition-transform"
          style={{ fontFamily: "'Instrument Sans', sans-serif" }}
        >
          <span>View More on GitHub</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
        <a
          href="https://www.sellanycode.com/profile/42362/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:scale-105 active:scale-95 transition-transform"
        >
          <img
            src="https://www.sellanycode.com/images/badge/available-on-sellanycode-light.svg"
            alt="Get my source codes on SellAnyCode"
            width={220}
            height={56}
          />
        </a>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
