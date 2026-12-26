import { motion } from "framer-motion";
import { Lightbulb, Compass, Rocket } from "lucide-react";
import how1 from "../../assets/how-1.jpg";
import how2 from "../../assets/how-2.jpg";
import how3 from "../../assets/how-3.jpg";

const steps = [
  {
    number: "01",
    title: "Think Beyond the Brief",
    description:
      "Every product starts with understanding the business model, user psychology, and technical constraints—not just pixels.",
    icon: Lightbulb,
    image: how2,
  },
  {
    number: "02",
    title: "Make Ideas Clear",
    description:
      "Translate complex requirements into clean wireframes, structured design systems, and intuitive user flows before writing production code.",
    icon: Compass,
    image: how1,
  },
  {
    number: "03",
    title: "Build & Improve",
    description:
      "Ship fast using modern React, Next.js, AI-assisted workflows, and Web3 integrations—then iterate based on real user feedback.",
    icon: Rocket,
    image: how3,
  },
];

export function HowIWork() {
  return (
    <section id="philosophy" className="py-24 bg-[#F7F7F7] px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p
            className="text-sm font-medium text-[#666666] mb-2"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Process &amp; Philosophy
          </p>
          <h2
            className="text-[32px] sm:text-[44px] md:text-[52px] font-bold text-[#0D0F17] leading-[1.05] tracking-[-0.035em]"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            How I Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative bg-[#0D0F17] text-white rounded-[24px] overflow-hidden min-h-[380px] flex flex-col justify-between p-8 hover:-translate-y-1.5 transition-transform duration-300"
              >
                {/* Background B&W Photo */}
                <img
                  src={step.image}
                  alt={step.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Dark Bottom Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F17] via-[#0D0F17]/65 to-[#0D0F17]/20" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </span>
                  <span
                    className="text-xs font-medium text-white/70"
                    style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                  >
                    {step.number}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3
                    className="text-[22px] font-semibold mb-2"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-[14px] sm:text-[15px] text-white/80 leading-[150%] min-h-[90px]"
                    style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
