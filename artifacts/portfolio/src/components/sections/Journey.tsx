import { motion } from "framer-motion";

const stages = [
  {
    category: "Current Focus",
    meta: "Web3 · Blockchain",
    title: "Web3 & Blockchain Product Developer",
    description:
      "Designing and developing blockchain-powered products, prediction market platforms, and modern Web3 applications. Working across frontend architecture, API integrations, wallet connectivity, and product functionality.",
  },
  {
    category: "Product Development",
    meta: "SaaS · AI · MVPs",
    title: "Product Developer",
    description:
      "Turning ideas into functional digital products, from prototypes and MVPs to scalable web applications. Combining AI-assisted development, UI/UX thinking, and practical implementation.",
  },
  {
    category: "Mentorship",
    meta: "2020–2025",
    title: "Career Advisor — CodersTrust Bangladesh",
    description:
      "Guided aspiring freelancers, designers, and developers in developing their skills, navigating digital careers, and preparing for opportunities in the global freelance market.",
  },
  {
    category: "Business & Strategy",
    meta: "E-commerce",
    title: "Digital Brand Manager — New Range LLC",
    description:
      "Led digital brand development, e-commerce initiatives, and strategic marketing activities, connecting brand identity with online business growth.",
  },
  {
    category: "Current · Remote (UK)",
    meta: "Ducas Limited · Full-Time Freelancer",
    title: "Remote Digital & Product Specialist — Ducas Limited (UK)",
    description:
      "Working remotely with Ducas Limited (UK) while operating as a full-time freelancer—delivering digital products, web systems, and brand execution for international clients.",
  },
  {
    category: "Foundation · Freelance",
    meta: "Fiverr & Upwork · 6–7+ Years",
    title: "Freelance Designer & Web Builder — Fiverr & Upwork",
    description:
      "Started on Fiverr and Upwork, delivering branding, UI/UX, and web projects for international clients—building a foundation in visual communication and client delivery.",
  },
];

export function Journey() {
  return (
    <section id="journey" className="py-24 bg-[#F7F7F7] px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p
            className="text-sm font-medium text-[#666666] mb-2"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Career &amp; Experience
          </p>
          <h2
            className="text-[32px] sm:text-[44px] md:text-[52px] font-bold text-[#0D0F17] leading-[1.05] tracking-[-0.035em] mb-3"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            The Evolution
          </h2>
          <p
            className="text-[15px] text-[#666666]"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            From visual creativity to engineering digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stages.map((stage, index) => (
            <motion.div
              key={stage.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white border border-[#E6E6E6]/80 rounded-[24px] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="px-3 py-1 rounded-full bg-[#F7F7F7] text-[#0D0F17] text-xs font-medium"
                    style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                  >
                    {stage.category}
                  </span>
                  <span
                    className="text-xs font-medium text-[#666666]"
                    style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                  >
                    {stage.meta}
                  </span>
                </div>

                <h3
                  className="text-[20px] font-semibold text-[#0D0F17] mb-2"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {stage.title}
                </h3>
                <p
                  className="text-[14px] sm:text-[15px] text-[#666666] leading-[150%]"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                >
                  {stage.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-[#E6E6E6] text-center">
          <p
            className="text-xs tracking-[0.2em] uppercase text-[#666666] font-medium"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Design · Business · Engineering · Technology
          </p>
        </div>
      </div>
    </section>
  );
}
