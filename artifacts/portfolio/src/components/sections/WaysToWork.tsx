import { motion } from "framer-motion";
import { Palette, Code2, Layers, ArrowUpRight, Landmark } from "lucide-react";
import { SiMastercard, SiVisa, SiPayoneer } from "react-icons/si";

const services = [
  {
    title: "Web3 Design & Development",
    price: "From $50/hr",
    description:
      "Decentralized applications, prediction markets, wallet connectivity, and multi-chain interfaces built with Next.js.",
    icon: Layers,
    bg: "bg-[#EEF6FF]",
    text: "text-[#1D4ED8]",
    tags: ["Web3 & DeFi", "Next.js", "Wallet UX"],
  },
  {
    title: "Full Stack",
    price: "From $50/hr",
    description:
      "End-to-end digital products, SaaS MVPs, API integrations, and AI-assisted workflows built to scale.",
    icon: Code2,
    bg: "bg-[#ECFDF5]",
    text: "text-[#047857]",
    tags: ["SaaS & MVPs", "AI Workflows", "Vercel"],
  },
  {
    title: "Content & Strategy",
    price: "From $30/hr",
    description:
      "Creative direction, brand identity, UI/UX systems, and visual strategy crafted for clarity and conversion.",
    icon: Palette,
    bg: "bg-[#F3F0FE]",
    text: "text-[#6D28D9]",
    tags: ["Creative Design", "Brand Strategy", "UI/UX"],
  },
];

export function WaysToWork() {
  return (
    <section id="services" className="py-24 bg-white px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p
            className="text-sm font-medium text-[#666666] mb-2"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Services
          </p>
          <h2
            className="text-[32px] sm:text-[44px] md:text-[52px] font-bold text-[#0D0F17] leading-[1.05] tracking-[-0.035em] mb-3"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Ways to Work Together
          </h2>
          <p
            className="text-[15px] text-[#666666]"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Flexible collaboration for startups, founders, and teams shipping digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.a
                key={service.title}
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("select-service", { detail: service.title }));
                }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group bg-[#F7F7F7] rounded-[24px] p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`w-12 h-12 rounded-full ${service.bg} ${service.text} flex items-center justify-center`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-white text-[#0D0F17] text-xs font-semibold">
                        {service.price}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-white text-[#0D0F17] flex items-center justify-center group-hover:bg-[#0D0F17] group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  <h3
                    className="text-[22px] font-semibold text-[#0D0F17] mb-2"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-[14px] sm:text-[15px] text-[#666666] leading-[150%] mb-6"
                    style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                  >
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white text-[#0D0F17] text-xs font-medium"
                      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            );
          })}
        </div>
        {/* Accepted Payment Methods Strip */}
        <div className="mt-12 pt-8 border-t border-[#E6E6E6] flex flex-wrap items-center justify-center gap-3">
          <span
            className="text-sm text-[#666666] mr-2"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Accepted Payment Methods
          </span>
          {[
            { name: "Mastercard", icon: SiMastercard, bg: "bg-[#FEF2F2]", text: "text-[#EB001B]" },
            { name: "Bank Transfer", icon: Landmark, bg: "bg-[#F7F7F7]", text: "text-[#0D0F17]" },
            { name: "Payoneer", icon: SiPayoneer, bg: "bg-[#ECFDF5]", text: "text-[#059669]" },
            { name: "Visa", icon: SiVisa, bg: "bg-[#EEF6FF]", text: "text-[#1A1F71]" },
          ].map((method) => {
            const Icon = method.icon;
            return (
              <span
                key={method.name}
                title={method.name}
                className={`w-10 h-10 rounded-full ${method.bg} ${method.text} flex items-center justify-center`}
              >
                <Icon className="w-5 h-5" />
              </span>
            );
          })}
          {[
            { name: "bKash", bg: "bg-[#FDF2F8]", text: "text-[#E2136E]" },
            { name: "Nagad", bg: "bg-[#FFF7ED]", text: "text-[#F97316]" },
            { name: "Rocket", bg: "bg-[#FAF5FF]", text: "text-[#9333EA]" },
          ].map((method) => (
            <span
              key={method.name}
              className={`px-3.5 py-1.5 rounded-full ${method.bg} ${method.text} text-xs font-semibold`}
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              {method.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
