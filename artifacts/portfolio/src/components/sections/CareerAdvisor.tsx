import { motion } from "framer-motion";
import { Users, ArrowUpRight } from "lucide-react";

export function CareerAdvisor() {
  return (
    <section id="mentorship" className="py-24 bg-white px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#F7F7F7] rounded-[28px] p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0D0F17] text-xs font-medium mb-5"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              <Users className="w-3.5 h-3.5" />
              Mentorship &amp; Community
            </span>
            <h2
              className="text-[28px] sm:text-[38px] md:text-[44px] font-bold text-[#0D0F17] leading-[1.1] tracking-[-0.03em] mb-4"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Helping 500+ Students Launch Freelancing Careers.
            </h2>
            <p
              className="text-[15px] sm:text-[16px] text-[#666666] leading-[160%]"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              From portfolio positioning and client communication to technical delivery—guiding aspiring designers and developers to succeed in the global remote market.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0F17] text-white text-[15px] font-medium hover:scale-105 active:scale-95 transition-transform shrink-0"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            <span>Book a Mentorship Session</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
