import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function OddslynFeatured() {
  return (
    <section id="oddslyn" className="py-24 bg-[#F7F7F7] px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p
            className="text-sm font-medium text-[#666666] mb-2"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Featured Web3 Platform
          </p>
          <h2
            className="text-[32px] sm:text-[44px] md:text-[52px] font-bold text-[#0D0F17] leading-[1.05] tracking-[-0.035em]"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Oddslyn
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-[28px] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-6 bg-[#0D0F17] rounded-[20px] p-8 sm:p-10 flex flex-col items-center justify-center min-h-[260px]">
            <img
              src="/brand/oddslyn-logo-transparent-white.png"
              alt="Oddslyn"
              className="max-w-[220px] sm:max-w-[260px] h-auto mb-6"
            />
            <div className="flex items-center gap-3">
              {["/icons/btc.svg", "/icons/eth.svg", "/icons/sol.svg", "/icons/bnb.svg"].map((icon) => (
                <img key={icon} src={icon} alt="" className="w-6 h-6" />
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F3F0FE] text-[#6D28D9] text-xs font-medium">
              Prediction Market Platform · Pre-launch
            </span>
            <h3
              className="text-2xl sm:text-3xl font-bold text-[#0D0F17]"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Web3 Prediction Marketplace &amp; Trading Infrastructure
            </h3>
            <p
              className="text-[15px] text-[#666666] leading-[160%]"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              A decentralized prediction-market platform involving wallet connectivity, trading infrastructure, market data integrations, and multi-chain payment verification.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {["Next.js", "TypeScript", "Web3", "API Integration", "Smart Contract Ecosystem"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#F7F7F7] text-[#0D0F17] text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="https://oddslyn.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D0F17] text-white text-sm font-medium hover:scale-105 active:scale-95 transition-transform"
              >
                <span>Visit Oddslyn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
